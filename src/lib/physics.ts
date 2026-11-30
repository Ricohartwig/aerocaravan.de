import { VehicleModel } from '@/config/vehicles';

const RHO = 1.225;
const G = 9.81;
const C_R = 0.012;
const ETA = 0.85;

export interface RangeCalculationInput {
  batteryNetKwh: number;
  soloKwhAt90: number;
  speedKmh: 80 | 90 | 100;
  vehicle: VehicleModel;
}

export interface RangeCalculationResult {
  soloAdjustedKwh: number;
  aeroDeltaKwh: number;
  rollDeltaKwh: number;
  totalKwhPer100km: number;
  increasePercent: number;
  range100to10Km: number;
  stage80to10Km: number;
  standardCaravanKwh: number;
  standardStage80to10Km: number;
  savedKwhPer100km: number;
}

export function calculateEvCaravanRange(
  input: RangeCalculationInput
): RangeCalculationResult {
  const v = input.speedKmh / 3.6;

  const speedMultiplier =
    input.speedKmh === 80 ? 0.885 : input.speedKmh === 100 ? 1.13 : 1.0;
  const soloAdjustedKwh = input.soloKwhAt90 * speedMultiplier;

  const aeroDeltaKwh =
    (0.5 * RHO * input.vehicle.dimensions.deltaCwA * v * v) / (36 * ETA);
  const rollDeltaKwh =
    (input.vehicle.weights.maxWeightKg * G * C_R) / (36 * ETA);

  const totalKwhPer100km = soloAdjustedKwh + aeroDeltaKwh + rollDeltaKwh;
  const increasePercent = (totalKwhPer100km / soloAdjustedKwh - 1) * 100;

  const stdAero = (0.5 * RHO * 1.28 * v * v) / (36 * ETA);
  const stdRoll = (1500 * G * C_R) / (36 * ETA);
  const standardCaravanKwh = soloAdjustedKwh + stdAero + stdRoll;

  const usableFirstLegKwh = input.batteryNetKwh * 0.9;
  const usableStageKwh = input.batteryNetKwh * 0.7;

  return {
    soloAdjustedKwh,
    aeroDeltaKwh,
    rollDeltaKwh,
    totalKwhPer100km,
    increasePercent,
    range100to10Km: Math.round((usableFirstLegKwh / totalKwhPer100km) * 100),
    stage80to10Km: Math.round((usableStageKwh / totalKwhPer100km) * 100),
    standardCaravanKwh,
    standardStage80to10Km: Math.round(
      (usableStageKwh / standardCaravanKwh) * 100
    ),
    savedKwhPer100km: standardCaravanKwh - totalKwhPer100km,
  };
}
