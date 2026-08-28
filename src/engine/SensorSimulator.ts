import {
  Institution,
  Equipment,
  Zone,
  GhostEvent,
  HourlyConsumptionPoint,
  ExecutiveMetrics,
  BlockConsumptionSummary,
  CampusBlock,
  BlockId,
} from '../types';
import { GhostEngine } from './GhostEngine';

export class SensorSimulator {
  public static addJitter(value: number, percentage = 0.02): number {
    const factor = 1 + (Math.random() * 2 - 1) * percentage;
    return Math.round(value * factor);
  }

  public static calculateExecutiveMetrics(
    equipments: Equipment[],
    ghostEvents: GhostEvent[],
    institution: Institution,
    history: HourlyConsumptionPoint[]
  ): ExecutiveMetrics {
    const activeGhosts = ghostEvents.filter((g) => g.status === 'ACTIVE');
    const resolvedGhosts = ghostEvents.filter((g) => g.status === 'RESOLVED');

    const currentDemandWatts = equipments.reduce((sum, e) => sum + e.currentPowerWatts, 0);
    const expectedDemandWatts = equipments.reduce((sum, e) => sum + e.expectedPowerWatts, 0);

    const currentDemandKw = Number((currentDemandWatts / 1000).toFixed(1));
    const expectedDemandKw = Number((expectedDemandWatts / 1000).toFixed(1));

    const activeWastedKWh = activeGhosts.reduce((sum, g) => sum + g.wastedKWh, 0);
    const historicalWastedKWh = history.reduce((sum, h) => sum + (h.hasAnomaly ? h.wastedDemandKw * 1.2 : 0), 0);
    const potentiallyWastedKwhToday = Number((activeWastedKWh + historicalWastedKWh * 0.3).toFixed(1));

    const avoidableCostTodayBrl = Number((potentiallyWastedKwhToday * institution.tariffPerKwh).toFixed(2));
    const associatedCo2TodayKg = Number((potentiallyWastedKwhToday * institution.carbonFactorKgPerKwh).toFixed(2));

    // Resolved energy cumulative
    const resolvedKWh = resolvedGhosts.reduce((sum, g) => sum + g.wastedKWh, 0) + 14.4;
    const avoidedEnergyToDateKwh = Number(resolvedKWh.toFixed(1));
    const avoidedCostToDateBrl = Number((avoidedEnergyToDateKwh * institution.tariffPerKwh).toFixed(2));
    const avoidedCo2ToDateKg = Number((avoidedEnergyToDateKwh * institution.carbonFactorKgPerKwh).toFixed(2));

    const totalDailyKwh = Number((currentDemandKw * 14.5 + potentiallyWastedKwhToday).toFixed(1));
    const wasteRatePercentage = Number(((potentiallyWastedKwhToday / (totalDailyKwh || 1)) * 100).toFixed(1));
    const energyEfficiencyIndex = Math.max(60, Math.min(98, Math.round(100 - wasteRatePercentage)));

    const outsideHoursConsumptionKw = Number(
      equipments
        .filter((e) => !e.policy.allowedOutsideHours && e.currentPowerWatts > e.standbyThresholdW + 50)
        .reduce((sum, e) => sum + e.currentPowerWatts, 0) / 1000
    ).toFixed(1) as any;

    const potentialMonthlySavingsBrl = Math.round(
      activeGhosts.reduce((acc, g) => acc + g.recommendation.estimatedFinancialSavingsBrl * 26, 0) + 2100
    );
    const potentialAnnualSavingsBrl = potentialMonthlySavingsBrl * 12;

    return {
      currentDemandKw,
      dailyAccumulatedKwh: totalDailyKwh,
      expectedDemandKw,
      potentiallyWastedKwhToday,
      avoidableCostTodayBrl,
      avoidedEnergyToDateKwh,
      avoidedCostToDateBrl,
      wasteRatePercentage,
      energyEfficiencyIndex,
      associatedCo2TodayKg,
      avoidedCo2ToDateKg,
      activeGhostEventsCount: activeGhosts.length,
      resolvedGhostEventsCount: resolvedGhosts.length,
      outsideHoursConsumptionKw: Number(outsideHoursConsumptionKw),
      potentialMonthlySavingsBrl,
      potentialAnnualSavingsBrl,
    };
  }

  public static calculateBlockSummaries(
    blocks: CampusBlock[],
    equipments: Equipment[],
    ghostEvents: GhostEvent[]
  ): BlockConsumptionSummary[] {
    return blocks.map((block) => {
      const blockEquipments = equipments.filter((e) => e.blockId === block.id);
      const blockGhosts = ghostEvents.filter((g) => g.blockId === block.id && g.status === 'ACTIVE');

      const currentWatts = blockEquipments.reduce((sum, e) => sum + e.currentPowerWatts, 0);
      const expectedWatts = blockEquipments.reduce((sum, e) => sum + e.expectedPowerWatts, 0);

      const currentDemandKw = Number((currentWatts / 1000).toFixed(1));
      const expectedDemandKw = Number((expectedWatts / 1000).toFixed(1));
      const wastedKwhToday = Number(blockGhosts.reduce((sum, g) => sum + g.wastedKWh, 0).toFixed(2));

      const wasteRatePercent = currentDemandKw > 0 ? Number(((wastedKwhToday / (currentDemandKw * 8 || 1)) * 100).toFixed(1)) : 0;
      const efficiencyIndex = Math.max(50, Math.min(99, Math.round(100 - wasteRatePercent)));

      return {
        blockId: block.id,
        name: block.name.split('—')[0].trim(),
        currentDemandKw,
        expectedDemandKw,
        wastedKwhToday,
        wasteRatePercent,
        activeEventsCount: blockGhosts.length,
        efficiencyIndex,
      };
    });
  }

  public static simulateTick(
    equipments: Equipment[],
    zones: Zone[],
    institution: Institution,
    currentGhosts: GhostEvent[],
    simulatedDate: Date
  ): {
    updatedEquipments: Equipment[];
    updatedGhosts: GhostEvent[];
  } {
    const updatedEquipments = equipments.map((e) => {
      if (e.status === 'INACTIVE' || e.status === 'STANDBY') {
        return {
          ...e,
          currentPowerWatts: this.addJitter(e.standbyThresholdW, 0.05),
          lastReadingTime: 'Agora',
        };
      }
      return {
        ...e,
        currentPowerWatts: this.addJitter(e.currentPowerWatts, 0.015),
        lastReadingTime: 'Agora',
      };
    });

    const zoneMap = new Map(zones.map((z) => [z.id, z]));
    let updatedGhosts = [...currentGhosts];

    for (const eq of updatedEquipments) {
      const zone = zoneMap.get(eq.zoneId);
      if (!zone) continue;

      const existingGhostIndex = updatedGhosts.findIndex(
        (g) => g.equipmentId === eq.id && g.status === 'ACTIVE'
      );

      if (existingGhostIndex >= 0) {
        const existing = updatedGhosts[existingGhostIndex];
        const newDuration = existing.durationMinutes + 1;
        const wastedWatts = Math.max(0, eq.currentPowerWatts - eq.expectedPowerWatts);
        const wastedKWh = Number(((wastedWatts / 1000) * (newDuration / 60)).toFixed(2));
        const financialImpactBrl = Number((wastedKWh * institution.tariffPerKwh).toFixed(2));
        const co2ImpactKg = Number((wastedKWh * institution.carbonFactorKgPerKwh).toFixed(3));

        updatedGhosts[existingGhostIndex] = {
          ...existing,
          durationMinutes: newDuration,
          currentPowerWatts: eq.currentPowerWatts,
          wastedKWh,
          financialImpactBrl,
          co2ImpactKg,
        };
      } else if (eq.status === 'ANOMALOUS') {
        const newGhost = GhostEngine.evaluateEquipment(eq, zone, institution, simulatedDate, 15);
        if (newGhost) {
          updatedGhosts.unshift(newGhost);
        }
      }
    }

    return {
      updatedEquipments,
      updatedGhosts,
    };
  }
}
