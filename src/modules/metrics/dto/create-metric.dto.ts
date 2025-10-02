import {
  IsString,
  IsNumber,
  IsEnum,
  IsDateString,
  IsNotEmpty,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import {
  MetricType,
  DistanceUnit,
  TemperatureUnit,
} from '../enums/metrics.enum';

export class CreateMetricDto {
  @ApiProperty({
    description: 'User ID who owns this metric',
    example: 'user123',
  })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({
    description: 'Type of metric to track',
    enum: MetricType,
    example: MetricType.DISTANCE,
  })
  @IsEnum(MetricType)
  metricType: MetricType;

  @ApiProperty({
    description: 'Numeric value of the metric',
    example: 100.5,
    type: 'number',
  })
  @IsNumber()
  value: number;

  @ApiProperty({
    description: 'Unit of measurement',
    example: 'm',
    enum: [...Object.values(DistanceUnit), ...Object.values(TemperatureUnit)],
  })
  @IsString()
  @IsNotEmpty()
  unit: string;

  @ApiProperty({
    description: 'Date when the metric was recorded',
    example: new Date().toISOString(),
    type: 'string',
    format: 'date-time',
  })
  @IsDateString()
  date: string;
}
