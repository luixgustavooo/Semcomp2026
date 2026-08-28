import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast, setSelectedGhost, ghostEvents } = useGhostData();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-8 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none text-xs">
      {toasts.map((toast) => {
        const isAnomaly = toast.type === 'ANOMALY_DETECTED';
        const isIntervention = toast.type === 'INTERVENTION_APPLIED';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-xl shadow-2xl border backdrop-blur-xl transition-all duration-300 transform translate-y-0 animate-in slide-in-from-bottom-2 ${
              isAnomaly
                ? 'bg-[#182018]/95 border-amber-500/40 shadow-amber-glow'
                : isIntervention
                ? 'bg-[#0E201C]/95 border-[#46C590]/50 shadow-mint-sm'
                : 'bg-[#112023]/95 border-[#1D353A] shadow-xl'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <div className="shrink-0 mt-0.5">
                {isAnomaly && (
                  <div className="w-6 h-6 rounded-md bg-amber-500/20 text-amber-400 flex items-center justify-center">
                    <AlertTriangle className="w-3.5 h-3.5" />
                  </div>
                )}
                {isIntervention && (
                  <div className="w-6 h-6 rounded-md bg-[#46C590]/20 text-[#46C590] flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                )}
                {!isAnomaly && !isIntervention && (
                  <div className="w-6 h-6 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center">
                    <Info className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-white tracking-wide">
                    {toast.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {toast.timestamp}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                  {toast.message}
                </p>

                {toast.eventId && (
                  <button
                    onClick={() => {
                      const evt = ghostEvents.find((x) => x.id === toast.eventId);
                      if (evt) setSelectedGhost(evt);
                    }}
                    className="mt-1.5 text-[10px] font-bold text-[#46C590] hover:underline flex items-center gap-1"
                  >
                    Examinar Diagnóstico →
                  </button>
                )}
              </div>

              <button
                onClick={() => dismissToast(toast.id)}
                className="shrink-0 text-slate-500 hover:text-slate-200 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
