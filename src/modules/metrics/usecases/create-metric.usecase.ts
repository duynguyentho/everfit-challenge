import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMetricDto } from '../dto/create-metric.dto';
import { MetricResponseDto } from '../dto/metric-response.dto';
import { Metric } from '../entities/metric.entity';
import { isValidUnit } from '../utils/unit-validation.util';
import { mapToResponseDto } from '../mappers/metric.mapper';
import { ValidationError, DatabaseError } from '../../../common/errors/custom-errors';

@Injectable()
export class CreateMetricUseCase {
  constructor(
    @InjectRepository(Metric)
    private readonly metricsRepository: Repository<Metric>,
  ) {}

  async execute(createMetricDto: CreateMetricDto): Promise<MetricResponseDto> {
    try {
      const { userId, metricType, value, unit, date } = createMetricDto;

      if (!isValidUnit(unit, metricType)) {
        throw new ValidationError(
          `Invalid unit '${unit}' for metric type '${metricType}'`,
          { unit, metricType },
        );
      }

      const metric = {
        userId,
        metricType,
        value,
        unit,
        date: new Date(date),
      };

      const savedMetric = await this.metricsRepository.save(metric);
      return mapToResponseDto(savedMetric);
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new DatabaseError(
        'Failed to save metric to database',
        { originalError: error.message },
      );
    }
  }
}
