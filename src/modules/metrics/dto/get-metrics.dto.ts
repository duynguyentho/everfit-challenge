import { IsString, IsEnum, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  MetricType,
  DistanceUnit,
  TemperatureUnit,
} from '../enums/metrics.enum';

export class GetMetricsDto {
  @ApiProperty({
    description: 'User ID to filter metrics',
    example: 'user123',
  })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({
    description: 'Type of metric to retrieve',
    enum: MetricType,
    example: MetricType.DISTANCE,
  })
  @IsEnum(MetricType)
  metricType: MetricType;

  @ApiProperty({
    description: 'Unit of measurement',
    example: 'm',
    enum: [...Object.values(DistanceUnit), ...Object.values(TemperatureUnit)],
  })
  @IsString()
  @IsOptional()
  unit?: string;
}
