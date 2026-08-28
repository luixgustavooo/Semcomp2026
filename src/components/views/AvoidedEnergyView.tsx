import React from 'react';
import {
  CheckCircle2,
  DollarSign,
  Zap,
  Leaf,
  Calendar,
  FileText,
  User,
  ShieldCheck,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';

export const AvoidedEnergyView: React.FC = () => {
  const { actionLogs, executiveMetrics } = useGhostData();

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Auditoria de Eficiência
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Energia Evitada pelo ENERGYGHOST (ActionLog)
          </h1>
          <p className="text-xs text-slate-400">
            Histórico auditável de intervenções manuais executadas e economia consolidada (UCSAL Campus Pituaçu).
          </p>
        </div>
      </div>

      {/* Avoided Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#112023] border border-[#46C590]/40 shadow-mint-sm space-y-1">
          <div className="flex items-center justify-between text-[#46C590] text-xs font-bold">
            <span>Energia Evitada Acumulada</span>
            <Zap className="w-4 h-4" />
          </div>
          <div className="text-2xl font-black text-white">
            {executiveMetrics.avoidedEnergyToDateKwh} <span className="text-xs font-normal text-slate-400">kWh</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Recuperação energética auditada de climatização e PCs
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-1">
          <div className="flex items-center justify-between text-slate-300 text-xs font-bold">
            <span>Economia Financeira Direta</span>
            <DollarSign className="w-4 h-4 text-[#46C590]" />
          </div>
          <div className="text-2xl font-black text-[#46C590]">
            R$ {executiveMetrics.avoidedCostToDateBrl.toFixed(2)}
          </div>
          <p className="text-[11px] text-slate-400">
            Calculado na tarifa A4 Neoenergia Coelba (R$ 0,965/kWh)
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-1">
          <div className="flex items-center justify-between text-teal-400 text-xs font-bold">
            <span>Emissões de CO₂e Evitadas</span>
            <Leaf className="w-4 h-4" />
          </div>
          <div className="text-2xl font-black text-white">
            {executiveMetrics.avoidedCo2ToDateKg} <span className="text-xs font-normal text-slate-400">kg CO₂e</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Fator do SIN: 0.060 kg CO₂e/kWh
          </p>
        </div>
      </div>

      {/* ActionLog Audit Table */}
      <div className="rounded-2xl bg-[#112023] border border-[#1D353A] overflow-hidden shadow-card-elevated">
        <div className="px-4 py-3 bg-[#16292D] border-b border-[#1D353A] flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Registro Cronológico de Intervenções Aplicadas (ActionLog)
          </h3>
          <span className="text-[11px] text-slate-400">{actionLogs.length} intervenções registradas</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#112023] text-slate-400 uppercase text-[10px] font-bold tracking-wider border-b border-[#1D353A]">
              <tr>
                <th className="px-4 py-3">Execução</th>
                <th className="px-4 py-3">Equipamento & Local</th>
                <th className="px-4 py-3">Ação Operacional</th>
                <th className="px-4 py-3">Responsável</th>
                <th className="px-4 py-3">Resultado / Resumo</th>
                <th className="px-4 py-3 text-right">Energia Evitada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#182A2E] text-slate-300">
              {actionLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#16292D]/40 transition-colors">
                  <td className="px-4 py-3 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                    {log.executedAt}
                  </td>

                  <td className="px-4 py-3">
                    <div className="font-bold text-white">{log.equipmentName}</div>
                    <span className="text-[10px] text-slate-500">{log.zoneName} • {log.blockName}</span>
                  </td>

                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#46C590]/20 text-[#46C590] border border-[#46C590]/30 font-mono">
                      {log.actionType}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-slate-300 font-medium">
                    {log.executedBy}
                  </td>

                  <td className="px-4 py-3 text-slate-300">
                    {log.actionSummary}
                  </td>

                  <td className="px-4 py-3 text-right font-bold text-[#46C590] whitespace-nowrap font-mono">
                    +{log.savedKWh} kWh <span className="text-slate-400 font-normal text-[10px]">(R$ {log.savedFinancialBrl.toFixed(2)})</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
