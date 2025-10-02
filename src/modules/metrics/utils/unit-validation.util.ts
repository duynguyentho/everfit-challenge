import {
  MetricType,
  DistanceUnit,
  TemperatureUnit,
} from '../enums/metrics.enum';

export function getAvailableUnits(metricType: MetricType): string[] {
  if (metricType === MetricType.DISTANCE) {
    return Object.values(DistanceUnit);
  }

  if (metricType === MetricType.TEMPERATURE) {
    return Object.values(TemperatureUnit);
  }

  return [];
}

export function isValidUnit(unit: string, metricType: MetricType): boolean {
  const availableUnits = getAvailableUnits(metricType);
  return availableUnits.includes(unit);
}

export function getMetricTypeFromUnit(unit: string): MetricType | null {
  if (Object.values(DistanceUnit).includes(unit as DistanceUnit)) {
    return MetricType.DISTANCE;
  }

  if (Object.values(TemperatureUnit).includes(unit as TemperatureUnit)) {
    return MetricType.TEMPERATURE;
  }

  return null;
}

export function areUnitsCompatible(unit1: string, unit2: string): boolean {
  const type1 = getMetricTypeFromUnit(unit1);
  const type2 = getMetricTypeFromUnit(unit2);

  return type1 !== null && type2 !== null && type1 === type2;
}
