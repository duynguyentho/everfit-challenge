import {
  IsString,
  IsEnum,
  IsOptional,
  IsIn,
  IsNotEmpty,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  MetricType,
  DistanceUnit,
  TemperatureUnit,
} from '../enums/metrics.enum';
import { CHART_PERIODS } from '../const/metrics.const';

export class GetChartDataDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsEnum(MetricType)
  metricType: MetricType;

  @IsIn([CHART_PERIODS.ONE_MONTH, CHART_PERIODS.TWO_MONTHS])
  period: string;

  @ApiProperty({
    description: 'Unit of measurement',
    example: 'm',
    enum: [...Object.values(DistanceUnit), ...Object.values(TemperatureUnit)],
  })
  @IsString()
  @IsOptional()
  unit: string;
}
