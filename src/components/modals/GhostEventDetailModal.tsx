import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  X,
  Zap,
  Users,
  Clock,
  DollarSign,
  Leaf,
  ShieldAlert,
  FileCheck,
} from 'lucide-react';
import { GhostEvent } from '../../types';
import { useGhostData } from '../../context/GhostDataContext';

interface GhostEventDetailModalProps {
  ghost: GhostEvent | null;
  onClose: () => void;
}

export const GhostEventDetailModal: React.FC<GhostEventDetailModalProps> = ({ ghost, onClose }) => {
  const { resolveGhostEvent, ignoreGhostEvent } = useGhostData();

  if (!ghost) return null;

  const isResolved = ghost.status === 'RESOLVED';
  const isUnderReview = ghost.status === 'UNDER_REVIEW';

  const handleResolve = () => {
    resolveGhostEvent(ghost.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0E191C] border border-[#46C590]/40 shadow-2xl p-6 space-y-5 text-xs">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#182A2E] hover:bg-[#1E353A] text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-3 border-b border-[#1D353A] pb-3">
          <div className="w-10 h-10 rounded-xl bg-[#46C590]/20 border border-[#46C590]/40 flex items-center justify-center text-[#46C590] shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-[#46C590]">{ghost.id}</span>
              <span className={`text-[10px] font-bold px-2 py-0.2 rounded border ${
                ghost.status === 'ACTIVE'
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                  : 'bg-[#46C590]/20 text-[#46C590] border-[#46C590]/30'
              }`}>
                {ghost.status}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-[#16292D] text-slate-300">
                {ghost.type}
              </span>
            </div>

            <h2 className="text-base font-black text-white mt-1">
              {ghost.equipmentName}
            </h2>
            <p className="text-slate-400 text-[11px]">
              Localização: <strong>{ghost.zoneName}</strong> • {ghost.blockName}
            </p>
          </div>
        </div>

        {/* Technical Snapshot Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-[#112023] border border-[#1D353A]">
            <span className="text-[9px] uppercase font-bold text-slate-400 block">Demanda Medida</span>
            <div className="text-base font-black text-white font-mono mt-0.5">
              {(ghost.currentPowerWatts / 1000).toFixed(2)} <span className="text-xs font-normal text-slate-400">kW</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#112023] border border-[#1D353A]">
            <span className="text-[9px] uppercase font-bold text-slate-400 block">Linha de Base</span>
            <div className="text-base font-black text-[#46C590] font-mono mt-0.5">
              {(ghost.expectedPowerWatts / 1000).toFixed(2)} <span className="text-xs font-normal text-slate-400">kW</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#112023] border border-[#1D353A]">
            <span className="text-[9px] uppercase font-bold text-slate-400 block">Ocupação no Setor</span>
            <div className="text-base font-bold text-white font-mono mt-0.5">
              {ghost.currentOccupancy} pessoas
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#112023] border border-[#1D353A]">
            <span className="text-[9px] uppercase font-bold text-slate-400 block">Duração do Desvio</span>
            <div className="text-base font-bold text-amber-400 font-mono mt-0.5">
              {ghost.durationMinutes} min
            </div>
          </div>
        </div>

        {/* Technical Diagnosis Description */}
        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>Diagnóstico Técnico do Evento</span>
          </h3>

          <p className="text-slate-200 leading-relaxed font-medium">
            "{ghost.technicalDiagnosis.summary}"
          </p>

          <ul className="space-y-1 pt-1 border-t border-[#182A2E]">
            {ghost.technicalDiagnosis.evidenceItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5 text-slate-300 text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#46C590] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="p-2 rounded bg-[#16292D] text-[10px] text-slate-400 border border-[#1D353A]">
            <strong className="text-slate-300">Regra Aplicada:</strong> {ghost.technicalDiagnosis.policyViolation}
          </div>
        </div>

        {/* Quantified Avoidable Impact */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-[#112023] border border-[#1D353A]">
            <span className="text-[9px] text-slate-400 uppercase font-bold block">Energia Evitável</span>
            <span className="text-base font-black text-white font-mono">{ghost.wastedKWh} kWh</span>
          </div>

          <div className="p-3 rounded-xl bg-[#112023] border border-[#1D353A]">
            <span className="text-[9px] text-slate-400 uppercase font-bold block">Impacto Financeiro</span>
            <span className="text-base font-black text-[#46C590] font-mono">R$ {ghost.financialImpactBrl.toFixed(2)}</span>
          </div>

          <div className="p-3 rounded-xl bg-[#112023] border border-[#1D353A]">
            <span className="text-[9px] text-slate-400 uppercase font-bold block">Emissões de CO₂e</span>
            <span className="text-base font-black text-teal-400 font-mono">{ghost.co2ImpactKg} kg</span>
          </div>
        </div>

        {/* Recommendation Box */}
        <div className="p-3.5 rounded-xl bg-[#112023] border border-[#46C590]/40 space-y-1.5 shadow-mint-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-[#46C590] flex items-center gap-1">
              <FileCheck className="w-3.5 h-3.5" />
              Recomendação Operacional Sugerida
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#16292D] text-slate-300">
              {ghost.recommendation.actionType}
            </span>
          </div>
          <div className="font-bold text-white">{ghost.recommendation.title}</div>
          <p className="text-slate-300 text-[11px]">
            {ghost.recommendation.description}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-[#1D353A]">
          <div className="text-slate-400 text-[11px]">
            {isResolved ? (
              <span className="text-[#46C590] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Intervenção executada e registrada no ActionLog.
              </span>
            ) : (
              <span>Avalie o diagnóstico antes de registrar a intervenção manual.</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!isResolved && (
              <button
                onClick={() => ignoreGhostEvent(ghost.id)}
                className="px-3 py-1.5 rounded-lg bg-[#16292D] hover:bg-[#1D353A] text-slate-300 text-xs font-semibold"
              >
                Colocar em Revisão
              </button>
            )}

            {!isResolved ? (
              <button
                onClick={handleResolve}
                className="px-4 py-1.5 rounded-lg bg-[#46C590] hover:bg-[#3db080] text-[#0C1517] font-bold shadow-mint-sm transition-all"
              >
                Aplicar Intervenção Manual
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-[#46C590] text-[#0C1517] font-bold"
              >
                Fechar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
