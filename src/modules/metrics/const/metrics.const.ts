import { DistanceUnit, TemperatureUnit } from '../enums/metrics.enum';

export const DISTANCE_CONVERSION_FACTORS = {
  [DistanceUnit.METER]: 1,
  [DistanceUnit.CENTIMETER]: 0.01,
  [DistanceUnit.INCH]: 0.0254,
  [DistanceUnit.FEET]: 0.3048,
  [DistanceUnit.YARD]: 0.9144,
} as const;

export const TEMPERATURE_CONVERSION_FACTORS = {
  [TemperatureUnit.CELSIUS]: 1,
  [TemperatureUnit.FAHRENHEIT]: 'formula',
  [TemperatureUnit.KELVIN]: 'formula',
} as const;

export const CHART_PERIODS = {
  ONE_MONTH: '1',
  TWO_MONTHS: '2',
} as const;

export const DEFAULT_PAGINATION = {
  LIMIT: 10,
  OFFSET: 0,
} as const;
