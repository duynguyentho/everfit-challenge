import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GetMetricsDto } from '../dto/get-metrics.dto';
import { MetricResponseDto } from '../dto/metric-response.dto';
import { Metric } from '../entities/metric.entity';
import { convertValue } from '../utils/unit-conversion.util';
import { mapToResponseDto } from '../mappers/metric.mapper';
import { DatabaseError, ValidationError } from '../../../common/errors/custom-errors';

@Injectable()
export class GetMetricsUseCase {
  constructor(
    @InjectRepository(Metric)
    private readonly metricsRepository: Repository<Metric>,
  ) {}

  async execute(getMetricsDto: GetMetricsDto): Promise<MetricResponseDto[]> {
    try {
      const { userId, metricType, unit } = getMetricsDto;

      if (!userId || !metricType) {
        throw new ValidationError(
          'userId and metricType are required',
          { userId, metricType },
        );
      }

      const metrics = await this.metricsRepository.find({
        where: {
          userId,
          metricType,
        },
        order: {
          date: 'DESC',
        },
      });

      return metrics.map((metric) => {
        const responseDto = mapToResponseDto(metric);

        if (unit && unit !== metric.unit) {
          try {
            const convertedValue = convertValue(
              metric.value,
              metric.unit,
              unit,
              metricType,
            );
            responseDto.convertedValue = convertedValue;
            responseDto.convertedUnit = unit;
          } catch (error) {
            console.warn(
              `Failed to convert ${metric.unit} to ${unit}:`,
              error.message,
            );
          }
        }

        return responseDto;
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new DatabaseError(
        'Failed to retrieve metrics from database',
        { originalError: error.message },
      );
    }
  }
}
