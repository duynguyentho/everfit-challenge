import {
  DistanceUnit,
  TemperatureUnit,
  MetricType,
} from '../enums/metrics.enum';
import { DISTANCE_CONVERSION_FACTORS } from '../const/metrics.const';
import { ConversionError } from '../../../common/errors/custom-errors';

export function convertDistance(
  value: number,
  fromUnit: DistanceUnit,
  toUnit: DistanceUnit,
): number {
  // Ensure value is a number
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    throw new ConversionError(`Invalid numeric value: ${value}`, {
      value,
      fromUnit,
      toUnit,
    });
  }
  
  const baseValue = numValue * DISTANCE_CONVERSION_FACTORS[fromUnit];

  return baseValue / DISTANCE_CONVERSION_FACTORS[toUnit];
}

export function convertTemperature(
  value: number,
  fromUnit: TemperatureUnit,
  toUnit: TemperatureUnit,
): number {
  let celsius: number;
  
  // Ensure value is a number
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    throw new ConversionError(`Invalid numeric value: ${value}`, {
      value,
      fromUnit,
      toUnit,
    });
  }
  
  switch (fromUnit) {
    case TemperatureUnit.CELSIUS:
      celsius = numValue;
      break;
    case TemperatureUnit.FAHRENHEIT:
      celsius = ((numValue - 32) * 5) / 9;
      break;
    case TemperatureUnit.KELVIN:
      celsius = numValue - 273.15;
      break;
    default:
      throw new ConversionError(`Unsupported temperature unit: ${fromUnit}`, {
        fromUnit,
        supportedUnits: Object.values(TemperatureUnit),
      });
  }

  switch (toUnit) {
    case TemperatureUnit.CELSIUS:
      return celsius;
    case TemperatureUnit.FAHRENHEIT:
      return (celsius * 9) / 5 + 32;
    case TemperatureUnit.KELVIN:
      return celsius + 273.15;
    default:
      throw new ConversionError(`Unsupported temperature unit: ${toUnit}`, {
        toUnit,
        supportedUnits: Object.values(TemperatureUnit),
      });
  }
}

export function convertValue(
  value: number,
  fromUnit: string,
  toUnit: string,
  metricType: MetricType,
): number {
  if (fromUnit === toUnit) {
    return value;
  }

  if (metricType === MetricType.DISTANCE) {
    return convertDistance(
      value,
      fromUnit as DistanceUnit,
      toUnit as DistanceUnit,
    );
  }

  if (metricType === MetricType.TEMPERATURE) {
    return convertTemperature(
      value,
      fromUnit as TemperatureUnit,
      toUnit as TemperatureUnit,
    );
  }

  throw new ConversionError(`Unsupported metric type: ${metricType}`, {
    metricType,
    supportedTypes: Object.values(MetricType),
  });
}
