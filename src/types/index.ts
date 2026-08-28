export type UserRole = 'ADMIN' | 'ENERGY_MANAGER' | 'FACILITIES_OPERATOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  institution: string;
  campus: string;
  createdAt: string;
}

export interface Institution {
  id: string;
  name: string; // "Universidade Católica do Salvador — UCSAL"
  campus: string; // "Campus Pituaçu"
  address: string;
  tariffPerKwh: number; // e.g. R$ 0.965 / kWh
  carbonFactorKgPerKwh: number; // e.g. 0.060 kg CO2e / kWh
}

export type BlockId = 'BLOCO_A' | 'BLOCO_B' | 'BIBLIOTECA' | 'ADMINISTRATIVO';

export interface CampusBlock {
  id: BlockId;
  name: string;
  description: string;
  totalAreaM2: number;
  totalZones: number;
  operatingStart: string;
  operatingEnd: string;
}

export type ZoneType =
  | 'CLASSROOM'
  | 'LABORATORY'
  | 'AUDITORIUM'
  | 'LIBRARY'
  | 'ADMINISTRATIVE'
  | 'SERVER_ROOM'
  | 'COMMON_AREA';

export interface Zone {
  id: string;
  blockId: BlockId;
  blockName: string;
  name: string;
  type: ZoneType;
  floor: number;
  operatingStart: string; // "07:00"
  operatingEnd: string;   // "22:30"
  currentOccupancy: number;
  occupancyCapacity: number;
  temperatureC: number;
  areaM2: number;
}

export type EquipmentCategory =
  | 'HVAC'
  | 'COMPUTING'
  | 'LIGHTING'
  | 'PROJECTION'
  | 'SERVER'
  | 'PUMPING'
  | 'OTHER';

export type Criticality = 'CRITICAL' | 'IMPORTANT' | 'NORMAL' | 'OPTIONAL';
export type EquipmentStatus = 'OPERATIONAL' | 'STANDBY' | 'INACTIVE' | 'ANOMALOUS';

export interface DevicePolicy {
  id: string;
  deviceId: string;
  maxIdleMinutes: number;        // e.g. 15 min tolerance without occupancy
  allowedOutsideHours: boolean; // e.g. false for classrooms, true for servers
  autoActionEnabled: boolean;   // false for critical infrastructure
}

export interface Equipment {
  id: string;
  zoneId: string;
  zoneName: string;
  blockId: BlockId;
  name: string;
  category: EquipmentCategory;
  criticality: Criticality;
  status: EquipmentStatus;
  ratedPowerWatts: number;
  currentPowerWatts: number;
  expectedPowerWatts: number;
  standbyThresholdW: number;
  policy: DevicePolicy;
  lastReadingTime: string;
}

export type GhostEventType =
  | 'UNOCCUPIED_CONSUMPTION'
  | 'OUTSIDE_OPERATING_HOURS'
  | 'WEEKEND_ANOMALY'
  | 'LOAD_DEVIATION'
  | 'STANDBY_EXCESS';

export type EventSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type EventStatus = 'ACTIVE' | 'RESOLVED' | 'UNDER_REVIEW';

export type ActionType =
  | 'SET_ECO_STANDBY'
  | 'DEACTIVATE_CIRCUIT'
  | 'DISPATCH_WORK_ORDER'
  | 'CALIBRATE_POLICY'
  | 'MANUAL_INSPECTION';

export interface Recommendation {
  id: string;
  ghostEventId: string;
  actionType: ActionType;
  title: string;
  description: string;
  technicalRationale: string;
  estimatedKWhSaved: number;
  estimatedFinancialSavingsBrl: number;
  estimatedCo2AvoidedKg: number;
}

export interface GhostEvent {
  id: string;
  equipmentId: string;
  equipmentName: string;
  category: EquipmentCategory;
  blockId: BlockId;
  blockName: string;
  zoneId: string;
  zoneName: string;
  type: GhostEventType;
  severity: EventSeverity;
  status: EventStatus;
  detectedAt: string;
  resolvedAt?: string;
  durationMinutes: number;
  currentPowerWatts: number;
  expectedPowerWatts: number;
  currentOccupancy: number;
  wastedKWh: number;
  financialImpactBrl: number;
  co2ImpactKg: number;
  technicalDiagnosis: {
    title: string;
    summary: string;
    evidenceItems: string[];
    policyViolation: string;
  };
  recommendation: Recommendation;
}

export interface ActionLog {
  id: string;
  ghostEventId: string;
  equipmentId: string;
  equipmentName: string;
  zoneName: string;
  blockName: string;
  actionType: ActionType;
  executedAt: string;
  executedBy: string;
  actionSummary: string;
  savedKWh: number;
  savedFinancialBrl: number;
  savedCo2Kg: number;
}

export interface ExecutiveMetrics {
  currentDemandKw: number;
  dailyAccumulatedKwh: number;
  expectedDemandKw: number;
  potentiallyWastedKwhToday: number;
  avoidableCostTodayBrl: number;
  avoidedEnergyToDateKwh: number;
  avoidedCostToDateBrl: number;
  wasteRatePercentage: number;
  energyEfficiencyIndex: number; // 0 to 100
  associatedCo2TodayKg: number;
  avoidedCo2ToDateKg: number;
  activeGhostEventsCount: number;
  resolvedGhostEventsCount: number;
  outsideHoursConsumptionKw: number;
  potentialMonthlySavingsBrl: number;
  potentialAnnualSavingsBrl: number;
}

export interface HourlyConsumptionPoint {
  time: string;
  hour: number;
  actualDemandKw: number;
  expectedBaselineKw: number;
  wastedDemandKw: number;
  campusOccupancyCount: number;
  hasAnomaly: boolean;
}

export interface BlockConsumptionSummary {
  blockId: BlockId;
  name: string;
  currentDemandKw: number;
  expectedDemandKw: number;
  wastedKwhToday: number;
  wasteRatePercent: number;
  activeEventsCount: number;
  efficiencyIndex: number;
}

export type DesktopModule =
  | 'overview'
  | 'monitoring'
  | 'environments'
  | 'ghost-events'
  | 'analysis'
  | 'avoided-energy'
  | 'environmental-impact'
  | 'recommendations'
  | 'reports'
  | 'settings';
