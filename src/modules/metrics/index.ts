export { MetricsModule } from './metrics.module';

export { Metric } from './entities/metric.entity';

export { CreateMetricDto } from './dto/create-metric.dto';
export { GetMetricsDto } from './dto/get-metrics.dto';
export { GetChartDataDto } from './dto/get-chart-data.dto';
export {
  MetricResponseDto,
  ChartDataPointDto,
  ChartDataResponseDto,
} from './dto/metric-response.dto';

export {
  MetricType,
  DistanceUnit,
  TemperatureUnit,
  ChartPeriod,
} from './enums/metrics.enum';

export {
  DISTANCE_CONVERSION_FACTORS,
  TEMPERATURE_CONVERSION_FACTORS,
  CHART_PERIODS,
  DEFAULT_PAGINATION,
} from './const/metrics.const';

export {
  getAvailableUnits,
  isValidUnit,
  getMetricTypeFromUnit,
  areUnitsCompatible,
} from './utils/unit-validation.util';
export {
  convertValue,
  convertDistance,
  convertTemperature,
} from './utils/unit-conversion.util';

export {
  mapToResponseDto,
  mapToChartDataPoint,
  mapToChartDataPointWithConversion,
  mapToResponseDtoArray,
  mapToChartDataPointArray,
} from './mappers/metric.mapper';

export { CreateMetricUseCase } from './usecases/create-metric.usecase';
export { GetMetricsUseCase } from './usecases/get-metrics.usecase';
export { GetChartDataUseCase } from './usecases/get-chart-data.usecase';
