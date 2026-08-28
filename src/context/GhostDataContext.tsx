import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Institution,
  CampusBlock,
  Zone,
  Equipment,
  DevicePolicy,
  GhostEvent,
  ActionLog,
  HourlyConsumptionPoint,
  ExecutiveMetrics,
  BlockConsumptionSummary,
  DesktopModule,
  BlockId,
} from '../types';
import {
  UCSAL_INSTITUTION,
  CAMPUS_BLOCKS,
  UCSAL_ZONES,
  UCSAL_EQUIPMENTS,
  INITIAL_GHOST_EVENTS,
  INITIAL_ACTION_LOGS,
  HOURLY_CONSUMPTION_SERIES,
  INITIAL_BLOCK_SUMMARIES,
  CURRENT_USER,
} from '../data/mockDatabase';
import { SensorSimulator } from '../engine/SensorSimulator';

export interface ToastAlert {
  id: string;
  type: 'ANOMALY_DETECTED' | 'INTERVENTION_APPLIED' | 'SYSTEM_INFO';
  title: string;
  message: string;
  timestamp: string;
  eventId?: string;
}

interface GhostDataContextType {
  institution: Institution;
  blocks: CampusBlock[];
  zones: Zone[];
  equipments: Equipment[];
  ghostEvents: GhostEvent[];
  activeGhosts: GhostEvent[];
  actionLogs: ActionLog[];
  hourlyConsumption: HourlyConsumptionPoint[];
  executiveMetrics: ExecutiveMetrics;
  blockSummaries: BlockConsumptionSummary[];
  
  // Navigation & Filters
  activeModule: DesktopModule;
  setActiveModule: (module: DesktopModule) => void;
  selectedBlockFilter: BlockId | 'ALL';
  setSelectedBlockFilter: (blockId: BlockId | 'ALL') => void;

  // Selected Modal Event
  selectedGhost: GhostEvent | null;
  setSelectedGhost: (event: GhostEvent | null) => void;

  // Notifications
  toasts: ToastAlert[];
  dismissToast: (id: string) => void;

  // Operations
  resolveGhostEvent: (id: string) => void;
  ignoreGhostEvent: (id: string) => void;
  updateDevicePolicy: (equipmentId: string, policyUpdates: Partial<DevicePolicy>) => void;
  updateInstitutionParameters: (params: Partial<Institution>) => void;
}

const GhostDataContext = createContext<GhostDataContextType | undefined>(undefined);

export const GhostDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [institution, setInstitution] = useState<Institution>(UCSAL_INSTITUTION);
  const [blocks] = useState<CampusBlock[]>(CAMPUS_BLOCKS);
  const [zones, setZones] = useState<Zone[]>(UCSAL_ZONES);
  const [equipments, setEquipments] = useState<Equipment[]>(UCSAL_EQUIPMENTS);
  const [ghostEvents, setGhostEvents] = useState<GhostEvent[]>(INITIAL_GHOST_EVENTS);
  const [actionLogs, setActionLogs] = useState<ActionLog[]>(INITIAL_ACTION_LOGS);
  const [hourlyConsumption, setHourlyConsumption] = useState<HourlyConsumptionPoint[]>(HOURLY_CONSUMPTION_SERIES);
  const [selectedGhost, setSelectedGhost] = useState<GhostEvent | null>(null);
  const [toasts, setToasts] = useState<ToastAlert[]>([]);

  // Desktop Navigation
  const [activeModule, setActiveModule] = useState<DesktopModule>('overview');
  const [selectedBlockFilter, setSelectedBlockFilter] = useState<BlockId | 'ALL'>('ALL');

  // Active Ghosts
  const activeGhosts = ghostEvents.filter((g) => g.status === 'ACTIVE');

  // Executive Metrics
  const executiveMetrics = SensorSimulator.calculateExecutiveMetrics(
    equipments,
    ghostEvents,
    institution,
    hourlyConsumption
  );

  // Block Summaries
  const blockSummaries = SensorSimulator.calculateBlockSummaries(
    blocks,
    equipments,
    ghostEvents
  );

  const addToast = useCallback((toast: Omit<ToastAlert, 'id' | 'timestamp'>) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    const newToast: ToastAlert = {
      ...toast,
      id,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setToasts((prev) => [newToast, ...prev.slice(0, 3)]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 6000);
  }, []);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Resolve Ghost Event (Apply Manual Intervention)
  const resolveGhostEvent = useCallback((id: string) => {
    const targetGhost = ghostEvents.find((g) => g.id === id);
    if (!targetGhost) return;

    // 1. Mark ghost event as resolved
    setGhostEvents((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, status: 'RESOLVED', resolvedAt: 'Hoje' }
          : g
      )
    );

    // 2. Reduce equipment power to baseline standby
    setEquipments((prev) =>
      prev.map((e) => {
        if (e.id === targetGhost.equipmentId) {
          return {
            ...e,
            currentPowerWatts: e.standbyThresholdW || 20,
            status: 'STANDBY',
            lastReadingTime: 'Agora',
          };
        }
        return e;
      })
    );

    // 3. Register ActionLog audit
    const newLog: ActionLog = {
      id: `log_ucsal_${Date.now()}`,
      ghostEventId: targetGhost.id,
      equipmentId: targetGhost.equipmentId,
      equipmentName: targetGhost.equipmentName,
      zoneName: targetGhost.zoneName,
      blockName: targetGhost.blockName,
      actionType: targetGhost.recommendation.actionType,
      executedAt: 'Hoje',
      executedBy: `${CURRENT_USER.name} (Gestor de Energia)`,
      actionSummary: `Intervenção manual executada: ${targetGhost.recommendation.title}`,
      savedKWh: targetGhost.wastedKWh,
      savedFinancialBrl: targetGhost.financialImpactBrl,
      savedCo2Kg: targetGhost.co2ImpactKg,
    };
    setActionLogs((prev) => [newLog, ...prev]);

    // 4. Update modal if currently opened
    if (selectedGhost && selectedGhost.id === id) {
      setSelectedGhost((prev) => (prev ? { ...prev, status: 'RESOLVED', resolvedAt: 'Hoje' } : null));
    }

    // 5. Update latest consumption chart point
    setHourlyConsumption((prev) => {
      const updated = [...prev];
      const lastIdx = updated.length - 1;
      if (lastIdx >= 0) {
        const last = updated[lastIdx];
        const savedKw = targetGhost.currentPowerWatts / 1000;
        updated[lastIdx] = {
          ...last,
          actualDemandKw: Math.max(last.expectedBaselineKw, Number((last.actualDemandKw - savedKw).toFixed(1))),
          wastedDemandKw: Math.max(0, Number((last.wastedDemandKw - savedKw).toFixed(1))),
        };
      }
      return updated;
    });

    addToast({
      type: 'INTERVENTION_APPLIED',
      title: 'Intervenção Energética Aplicada',
      message: `${targetGhost.equipmentName} foi ajustado para modo econômico. Economia registrada de ${targetGhost.wastedKWh} kWh.`,
      eventId: id,
    });
  }, [ghostEvents, selectedGhost, addToast]);

  const ignoreGhostEvent = useCallback((id: string) => {
    setGhostEvents((prev) =>
      prev.map((g) => (g.id === id ? { ...g, status: 'UNDER_REVIEW' } : g))
    );
    if (selectedGhost && selectedGhost.id === id) {
      setSelectedGhost((prev) => (prev ? { ...prev, status: 'UNDER_REVIEW' } : null));
    }
  }, [selectedGhost]);

  const updateDevicePolicy = (equipmentId: string, policyUpdates: Partial<DevicePolicy>) => {
    setEquipments((prev) =>
      prev.map((e) => {
        if (e.id === equipmentId) {
          return {
            ...e,
            policy: {
              ...e.policy,
              ...policyUpdates,
            },
          };
        }
        return e;
      })
    );

    addToast({
      type: 'SYSTEM_INFO',
      title: 'Política Operacional Salva',
      message: 'Os novos parâmetros de tolerância foram atualizados no sistema.',
    });
  };

  const updateInstitutionParameters = (params: Partial<Institution>) => {
    setInstitution((prev) => ({ ...prev, ...params }));
    addToast({
      type: 'SYSTEM_INFO',
      title: 'Parâmetros Institucionais Atualizados',
      message: 'Tarifas e fatores de emissão recalculados para o Campus Pituaçu.',
    });
  };

  // Internal heartbeat ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setEquipments((prevEquipments) => {
        const { updatedEquipments, updatedGhosts } = SensorSimulator.simulateTick(
          prevEquipments,
          zones,
          institution,
          ghostEvents,
          new Date()
        );
        setGhostEvents(updatedGhosts);
        return updatedEquipments;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [zones, institution, ghostEvents]);

  return (
    <GhostDataContext.Provider
      value={{
        institution,
        blocks,
        zones,
        equipments,
        ghostEvents,
        activeGhosts,
        actionLogs,
        hourlyConsumption,
        executiveMetrics,
        blockSummaries,
        activeModule,
        setActiveModule,
        selectedBlockFilter,
        setSelectedBlockFilter,
        selectedGhost,
        setSelectedGhost,
        toasts,
        dismissToast,
        resolveGhostEvent,
        ignoreGhostEvent,
        updateDevicePolicy,
        updateInstitutionParameters,
      }}
    >
      {children}
    </GhostDataContext.Provider>
  );
};

export const useGhostData = () => {
  const context = useContext(GhostDataContext);
  if (!context) {
    throw new Error('useGhostData must be used within a GhostDataProvider');
  }
  return context;
};
