import React from 'react';
import {
  Lightbulb,
  CheckCircle2,
  Zap,
  DollarSign,
  ArrowRight,
  TrendingDown,
  FileCheck,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';

export const RecommendationsView: React.FC = () => {
  const { activeGhosts, resolveGhostEvent, setSelectedGhost } = useGhostData();

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Otimização de Consumo
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Central de Recomendações de Eficiência Energética
          </h1>
          <p className="text-xs text-slate-400">
            Ações sugeridas pelo motor algorítmico do ENERGYGHOST para mitigação imediata de desperdícios (UCSAL Campus Pituaçu).
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-[#112023] border border-[#1D353A] text-slate-300">
          Recomendações Pendentes: <strong className="text-[#46C590]">{activeGhosts.length}</strong>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="space-y-3">
        {activeGhosts.map((event) => {
          const rec = event.recommendation;

          return (
            <div
              key={rec.id}
              className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] hover:border-[#46C590]/40 transition-colors space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#182A2E] pb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#16292D] text-[#46C590] border border-[#46C590]/30 font-mono">
                    {rec.actionType}
                  </span>
                  <h3 className="text-xs font-bold text-white">{rec.title}</h3>
                </div>

                <span className="text-[11px] text-slate-400">
                  Origem: <strong>{event.equipmentName}</strong> ({event.zoneName} • {event.blockName})
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2 space-y-1.5">
                  <p className="text-slate-200 font-medium">
                    {rec.description}
                  </p>
                  <p className="text-slate-400 text-[11px]">
                    <strong className="text-slate-300">Justificativa Técnica:</strong> {rec.technicalRationale}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#16292D] border border-[#1D353A] flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Energia Recuperável:</span>
                    <span className="font-bold text-white font-mono">{rec.estimatedKWhSaved} kWh</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Economia Financeira:</span>
                    <span className="font-bold text-[#46C590] font-mono">R$ {rec.estimatedFinancialSavingsBrl.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Redução de CO₂e:</span>
                    <span className="font-bold text-teal-400 font-mono">{rec.estimatedCo2AvoidedKg} kg</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#182A2E]">
                <button
                  onClick={() => setSelectedGhost(event)}
                  className="px-3 py-1 rounded bg-[#16292D] hover:bg-[#1D353A] text-slate-300 text-[11px] font-semibold border border-[#1D353A]"
                >
                  Examinar Diagnóstico Completo
                </button>

                <button
                  onClick={() => resolveGhostEvent(event.id)}
                  className="px-3 py-1 rounded bg-[#46C590] hover:bg-[#3db080] text-[#0C1517] text-[11px] font-bold shadow-mint-sm flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Aplicar Recomendação</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
