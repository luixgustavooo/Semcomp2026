import {
  Equipment,
  Zone,
  Institution,
  GhostEvent,
  GhostEventType,
  EventSeverity,
  Recommendation,
  ActionType,
} from '../types';

export class GhostEngine {
  /**
   * Avalia a telemetria do equipamento contra a DevicePolicy e regras operacionais
   */
  public static evaluateEquipment(
    equipment: Equipment,
    zone: Zone,
    institution: Institution,
    currentTime: Date = new Date(),
    durationMinutes: number = 45
  ): GhostEvent | null {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const dayOfWeek = currentTime.getDay(); // 0 = Domingo, 6 = Sábado
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    const [startH, startM] = zone.operatingStart.split(':').map(Number);
    const [endH, endM] = zone.operatingEnd.split(':').map(Number);
    const currentTotalMin = hours * 60 + minutes;
    const startTotalMin = startH * 60 + startM;
    const endTotalMin = endH * 60 + endM;

    const isOutsideOperatingHours = isWeekend || currentTotalMin < startTotalMin || currentTotalMin > endTotalMin;
    const isUnoccupied = zone.currentOccupancy === 0;
    const wastedWatts = Math.max(0, equipment.currentPowerWatts - equipment.expectedPowerWatts);

    let detectedType: GhostEventType | null = null;
    let severity: EventSeverity = 'MEDIUM';

    // 1. UNOCCUPIED_CONSUMPTION: Ambiente sem ocupação excedendo maxIdleMinutes
    if (isUnoccupied && equipment.currentPowerWatts > (equipment.standbyThresholdW * 1.5 + 50) && durationMinutes >= (equipment.policy.maxIdleMinutes || 15)) {
      detectedType = 'UNOCCUPIED_CONSUMPTION';
      severity = equipment.currentPowerWatts > 1500 ? 'HIGH' : 'MEDIUM';
    }
    // 2. WEEKEND_ANOMALY: Equipamento em carga durante final de semana
    else if (isWeekend && !equipment.policy.allowedOutsideHours && equipment.currentPowerWatts > (equipment.standbyThresholdW + 40)) {
      detectedType = 'WEEKEND_ANOMALY';
      severity = 'HIGH';
    }
    // 3. OUTSIDE_OPERATING_HOURS: Carga ativa fora da janela cadastrada
    else if (isOutsideOperatingHours && !equipment.policy.allowedOutsideHours && equipment.currentPowerWatts > (equipment.standbyThresholdW + 60)) {
      detectedType = 'OUTSIDE_OPERATING_HOURS';
      severity = 'MEDIUM';
    }
    // 4. LOAD_DEVIATION: Desvio superior a 50% da curva de referência
    else if (equipment.expectedPowerWatts > 0 && (equipment.currentPowerWatts / equipment.expectedPowerWatts) >= 1.5) {
      detectedType = 'LOAD_DEVIATION';
      severity = 'HIGH';
    }

    if (!detectedType) {
      return null;
    }

    const wastedKWh = Number(((wastedWatts / 1000) * (durationMinutes / 60)).toFixed(2));
    const financialImpactBrl = Number((wastedKWh * institution.tariffPerKwh).toFixed(2));
    const co2ImpactKg = Number((wastedKWh * institution.carbonFactorKgPerKwh).toFixed(3));

    const eventId = `EVT-${Date.now().toString().slice(-4)}`;
    const actionType: ActionType =
      detectedType === 'UNOCCUPIED_CONSUMPTION' && equipment.category === 'HVAC'
        ? 'SET_ECO_STANDBY'
        : 'DEACTIVATE_CIRCUIT';

    const recommendation: Recommendation = {
      id: `rec_${eventId}`,
      ghostEventId: eventId,
      actionType,
      title:
        actionType === 'SET_ECO_STANDBY'
          ? 'Comutar Equipamento para Modo Standby Eco'
          : 'Desativar Alimentação Elétrica do Circuito',
      description:
        actionType === 'SET_ECO_STANDBY'
          ? `Recomenda-se avaliar o ajuste para modo econômico de ${equipment.name} devido à ausência de ocupação no ambiente.`
          : `Recomenda-se avaliar a desativação deste equipamento para eliminar o consumo elétrico desnecessário.`,
      technicalRationale: `A intervenção imediata recupera ${(wastedWatts / 1000).toFixed(2)} kW de demanda sem prejudicar a rotina acadêmica.`,
      estimatedKWhSaved: wastedKWh,
      estimatedFinancialSavingsBrl: financialImpactBrl,
      estimatedCo2AvoidedKg: co2ImpactKg,
    };

    const technicalDiagnosis = this.generateTechnicalDiagnosis(
      detectedType,
      equipment,
      zone,
      durationMinutes,
      wastedWatts
    );

    return {
      id: eventId,
      equipmentId: equipment.id,
      equipmentName: equipment.name,
      category: equipment.category,
      blockId: zone.blockId,
      blockName: zone.blockName,
      zoneId: zone.id,
      zoneName: zone.name,
      type: detectedType,
      severity,
      status: 'ACTIVE',
      detectedAt: `Há ${durationMinutes} min`,
      durationMinutes,
      currentPowerWatts: equipment.currentPowerWatts,
      expectedPowerWatts: equipment.expectedPowerWatts,
      currentOccupancy: zone.currentOccupancy,
      wastedKWh,
      financialImpactBrl,
      co2ImpactKg,
      technicalDiagnosis,
      recommendation,
    };
  }

  private static generateTechnicalDiagnosis(
    type: GhostEventType,
    equipment: Equipment,
    zone: Zone,
    durationMinutes: number,
    wastedWatts: number
  ) {
    const actualKw = (equipment.currentPowerWatts / 1000).toFixed(2);
    const expectedKw = (equipment.expectedPowerWatts / 1000).toFixed(2);

    switch (type) {
      case 'UNOCCUPIED_CONSUMPTION':
        return {
          title: 'Consumo energético incompatível com ambiente desocupado',
          summary: `Foi identificado consumo energético contínuo de ${actualKw} kW no equipamento ${equipment.name} enquanto o ambiente ${zone.name} permanece sem ocupação por ${durationMinutes} minutos.`,
          evidenceItems: [
            `Ocupação registrada: 0 pessoas no setor ${zone.name} há ${durationMinutes} minutos`,
            `Demanda medida: ${actualKw} kW (esperado em repouso: ${expectedKw} kW)`,
            `Duração da ociosidade: ${durationMinutes} minutos contínuos`,
            `Potência dissipada desnecessariamente: ${(wastedWatts / 1000).toFixed(2)} kW`,
          ],
          policyViolation: `Violação do parâmetro DevicePolicy.maxIdleMinutes (tolerância configurada: ${equipment.policy.maxIdleMinutes} minutos).`,
        };

      case 'OUTSIDE_OPERATING_HOURS':
        return {
          title: 'Operação ativa fora da janela de horário institucional',
          summary: `${equipment.name} permanece em regime de carga ativa após o término do expediente cadastrado para a zona (${zone.operatingEnd}).`,
          evidenceItems: [
            `Horário programado da zona: ${zone.operatingStart} às ${zone.operatingEnd}`,
            `Demanda ativa registrada: ${actualKw} kW vs modo standby de ${expectedKw} kW`,
            `Setor sem atividade letiva ou administrativa registrada`,
          ],
          policyViolation: 'Violação da diretiva de corte pós-expediente (allowedOutsideHours = false).',
        };

      case 'WEEKEND_ANOMALY':
        return {
          title: 'Consumo energético registrado em final de semana',
          summary: `Identificada operação de ${equipment.name} durante o fechamento do campus no final de semana sem autorização de uso.`,
          evidenceItems: [
            'Calendário do campus: Prédio sem expediente acadêmico',
            `Demanda ativa medida: ${actualKw} kW`,
            'Zero pessoas registradas no pavimento',
          ],
          policyViolation: 'Violação da política institucional de isolamento elétrico de final de semana.',
        };

      case 'LOAD_DEVIATION':
      default:
        return {
          title: 'Desvio anômalo de demanda acima da linha de base',
          summary: `O equipamento ${equipment.name} apresenta consumo elétrico 50% superior ao histórico padrão para esta faixa de operação.`,
          evidenceItems: [
            `Demanda medida: ${actualKw} kW vs baseline esperado de ${expectedKw} kW`,
            `Variação detectada: +${Math.round(((equipment.currentPowerWatts - equipment.expectedPowerWatts) / (equipment.expectedPowerWatts || 1)) * 100)}%`,
            'Indicação de possível sobrecarga mecânica ou processo computacional retido',
          ],
          policyViolation: 'Superação do limiar estatístico de tolerância operacional.',
        };
    }
  }
}
