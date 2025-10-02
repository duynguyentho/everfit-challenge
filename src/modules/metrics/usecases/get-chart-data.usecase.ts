import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { ChartDataResponseDto } from '../dto/metric-response.dto';
import { Metric } from '../entities/metric.entity';
import { MetricType, ChartPeriod } from '../enums/metrics.enum';
import { convertValue } from '../utils/unit-conversion.util';
import { mapToChartDataPointWithConversion } from '../mappers/metric.mapper';
import { GetChartDataDto } from '../dto/get-chart-data.dto';
import { DatabaseError, ValidationError } from '../../../common/errors/custom-errors';

@Injectable()
export class GetChartDataUseCase {
  constructor(
    @InjectRepository(Metric)
    private readonly metricsRepository: Repository<Metric>,
  ) {}

  async execute(params: GetChartDataDto): Promise<ChartDataResponseDto> {
    try {
      const { userId, metricType, period, unit } = params;

      if (!userId || !metricType || !period) {
        throw new ValidationError(
          'userId, metricType, and period are required',
          { userId, metricType, period },
        );
      }

      const endDate = new Date();
      const startDate = new Date();
      const monthsBack = parseInt(period);
      
      if (isNaN(monthsBack) || monthsBack <= 0) {
        throw new ValidationError(
          'Invalid period format. Must be a positive number',
          { period, monthsBack },
        );
      }
      
      startDate.setMonth(endDate.getMonth() - monthsBack);

      const metrics = await this.metricsRepository
        .createQueryBuilder('metric')
        .select([
          'metric.id',
          'metric.value',
          'metric.unit',
          'metric.date',
          'metric.metricType',
          'metric.userId',
        ])
        .where('metric.userId = :userId', { userId })
        .andWhere('metric.metricType = :metricType', { metricType })
        .andWhere('metric.date BETWEEN :startDate AND :endDate', {
          startDate,
          endDate,
        })
        .distinctOn(['DATE(metric.date)'])
        .orderBy('DATE(metric.date)', 'ASC')
        .addOrderBy('metric.date', 'DESC')
        .getMany();

      const chartData = metrics
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .map((metric) => {
          let convertedValue: number | undefined;
          let convertedUnit: string | undefined;

          if (unit && unit !== metric.unit) {
            try {
              convertedValue = convertValue(
                metric.value,
                metric.unit,
                unit,
                metricType,
              );
              convertedUnit = unit;
            } catch (error) {
              console.warn(
                `Failed to convert ${metric.unit} to ${unit}:`,
                error.message,
              );
            }
          }

          return mapToChartDataPointWithConversion(
            metric,
            convertedValue,
            convertedUnit,
          );
        });

      return {
        data: chartData,
        period: `${period} month${monthsBack > 1 ? 's' : ''}`,
        metricType,
        totalPoints: chartData.length,
      };
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new DatabaseError(
        'Failed to retrieve chart data from database',
        { originalError: error.message },
      );
    }
  }
}
