import { MetricType } from '../enums/metrics.enum';

export class MetricResponseDto {
  id: string;
  userId: string;
  metricType: MetricType;
  value: number;
  unit: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
  convertedValue?: number;
  convertedUnit?: string;
}

export class ChartDataPointDto {
  date: string;
  value: number;
  unit: string;
  convertedValue?: number;
  convertedUnit?: string;
}

export class ChartDataResponseDto {
  data: ChartDataPointDto[];
  period: string;
  metricType: MetricType;
  totalPoints: number;
}
