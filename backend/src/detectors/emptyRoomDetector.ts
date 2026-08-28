/**
 * WG-01 — Empty Room Ghost Detector
 * Rule: Occupancy = 0 AND powerWatts > expectedStandbyWatts AND duration > threshold
 */
export interface DetectionInput {
  deviceId: string;
  zoneId: string;
  occupancy: number;
  currentPowerWatts: number;
  expectedStandbyWatts: number;
  durationMinutes: number;
  tariffPerKwh: number;
  carbonFactor: number;
}

export class EmptyRoomDetector {
  public static readonly THRESHOLD_MINUTES = 15;

  public static detect(input: DetectionInput) {
    const isUnoccupied = input.occupancy === 0;
    const isPowerExceedingStandby = input.currentPowerWatts > (input.expectedStandbyWatts * 1.5 + 50);
    const isDurationExceeded = input.durationMinutes >= this.THRESHOLD_MINUTES;

    if (isUnoccupied && isPowerExceedingStandby && isDurationExceeded) {
      const wastedWatts = input.currentPowerWatts - input.expectedStandbyWatts;
      const wastedKwh = (wastedWatts / 1000) * (input.durationMinutes / 60);
      const estimatedCost = wastedKwh * input.tariffPerKwh;
      const estimatedCo2 = wastedKwh * input.carbonFactor;

      return {
        isGhost: true,
        type: 'EMPTY_ROOM',
        confidence: 96,
        wastedKwh,
        estimatedCost,
        estimatedCo2,
        explanation: `Equipamento consumindo ${(input.currentPowerWatts / 1000).toFixed(2)} kW em setor com 0 ocupantes há ${input.durationMinutes} minutos.`,
      };
    }

    return { isGhost: false };
  }
}
