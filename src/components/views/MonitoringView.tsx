import React from 'react';
import {
  Activity,
  Zap,
  Clock,
  Building,
  Shield,
  Layers,
  ArrowUpRight,
  TrendingDown,
  Info,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';

export const MonitoringView: React.FC = () => {
  const { blocks, equipments, executiveMetrics, blockSummaries } = useGhostData();

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Módulo de Telemetria
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Monitoramento Energético em Tempo Real
          </h1>
          <p className="text-xs text-slate-400">
            Acompanhamento de demanda ativa por bloco e regime de funcionamento (UCSAL Campus Pituaçu).
          </p>
        </div>

        <div className="flex items-center gap-3 text-slate-300">
          <div className="p-2 rounded-lg bg-[#112023] border border-[#1D353A] flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#46C590]" />
            <span>Carga Pós-Expediente: <strong className="text-amber-400 font-mono">{executiveMetrics.outsideHoursConsumptionKw} kW</strong></span>
          </div>
        </div>
      </div>

      {/* Block Demand Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {blockSummaries.map((b) => (
          <div key={b.blockId} className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">{b.blockId.replace('_', ' ')}</span>
                <h3 className="text-xs font-bold text-white mt-0.5">{b.name}</h3>
              </div>
              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${b.activeEventsCount > 0 ? 'bg-amber-500/20 text-amber-400' : 'bg-[#46C590]/20 text-[#46C590]'}`}>
                {b.activeEventsCount > 0 ? `${b.activeEventsCount} Desperdícios` : 'Nominal'}
              </span>
            </div>

            <div className="space-y-1 py-1 border-y border-[#182A2E]">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Demanda Medida:</span>
                <span className="font-bold text-white font-mono">{b.currentDemandKw} kW</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Linha de Base:</span>
                <span className="font-bold text-[#46C590] font-mono">{b.expectedDemandKw} kW</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Desperdício Estimado:</span>
                <span className="font-bold text-amber-400 font-mono">{b.wastedKwhToday} kWh</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Eficiência Operacional:</span>
              <span className="font-bold text-[#46C590]">{b.efficiencyIndex}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Equipment Live Monitoring Table */}
      <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3">
        <div className="flex items-center justify-between border-b border-[#1D353A] pb-2.5">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Telemetria Instantânea dos Equipamentos Monitorados
          </h3>
          <span className="text-[11px] text-slate-400">
            {equipments.length} dispositivos operando no gateway
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#16292D] text-slate-400 uppercase text-[10px] font-bold tracking-wider border-b border-[#1D353A]">
              <tr>
                <th className="px-4 py-3">Equipamento</th>
                <th className="px-4 py-3">Ambiente & Bloco</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Demanda Medida</th>
                <th className="px-4 py-3">Referência</th>
                <th className="px-4 py-3">Status Operacional</th>
                <th className="px-4 py-3 text-right">Última Leitura</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#182A2E] text-slate-300">
              {equipments.map((eq) => {
                const isAnomalous = eq.status === 'ANOMALOUS';

                return (
                  <tr key={eq.id} className="hover:bg-[#16292D]/40 transition-colors">
                    <td className="px-4 py-3 font-semibold text-white">
                      {eq.name}
                    </td>

                    <td className="px-4 py-3 text-slate-400">
                      <div>{eq.zoneName}</div>
                      <span className="text-[10px] text-slate-500">{eq.blockId.replace('_', ' ')}</span>
                    </td>

                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-[#16292D] text-slate-300 font-mono text-[10px]">
                        {eq.category}
                      </span>
                    </td>

                    <td className="px-4 py-3 font-mono font-bold">
                      <span className={isAnomalous ? 'text-amber-400' : 'text-slate-200'}>
                        {(eq.currentPowerWatts / 1000).toFixed(2)} kW
                      </span>
                    </td>

                    <td className="px-4 py-3 font-mono text-slate-400">
                      {(eq.expectedPowerWatts / 1000).toFixed(2)} kW
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isAnomalous
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : eq.status === 'STANDBY'
                            ? 'bg-[#182A2E] text-slate-300'
                            : 'bg-[#46C590]/20 text-[#46C590] border border-[#46C590]/30'
                        }`}
                      >
                        {isAnomalous ? 'DESVIO DETECTADO' : eq.status}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-right text-slate-500 font-mono text-[10px]">
                      {eq.lastReadingTime}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
