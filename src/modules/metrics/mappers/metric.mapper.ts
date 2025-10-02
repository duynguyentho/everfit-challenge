import { Metric } from '../entities/metric.entity';
import {
  MetricResponseDto,
  ChartDataPointDto,
} from '../dto/metric-response.dto';

export function mapToResponseDto(metric: Metric): MetricResponseDto {
  return {
    id: metric.id,
    userId: metric.userId,
    metricType: metric.metricType,
    value: metric.value,
    unit: metric.unit,
    date: metric.date,
    createdAt: metric.createdAt,
    updatedAt: metric.updatedAt,
  };
}

export function mapToChartDataPoint(metric: Metric): ChartDataPointDto {
  return {
    date: metric.date.toISOString().split('T')[0],
    value: metric.value,
    unit: metric.unit,
  };
}

export function mapToChartDataPointWithConversion(
  metric: Metric,
  convertedValue?: number,
  convertedUnit?: string,
): ChartDataPointDto {
  const dataPoint: ChartDataPointDto = {
    date: metric.date.toISOString().split('T')[0],
    value: metric.value,
    unit: metric.unit,
  };

  if (convertedValue !== undefined && convertedUnit) {
    dataPoint.convertedValue = convertedValue;
    dataPoint.convertedUnit = convertedUnit;
  }

  return dataPoint;
}

export function mapToResponseDtoArray(metrics: Metric[]): MetricResponseDto[] {
  return metrics.map(mapToResponseDto);
}

export function mapToChartDataPointArray(
  metrics: Metric[],
): ChartDataPointDto[] {
  return metrics.map(mapToChartDataPoint);
}
