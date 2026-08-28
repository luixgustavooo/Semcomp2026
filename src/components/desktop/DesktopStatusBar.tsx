import React from 'react';
import { Database, ShieldCheck, Cpu, HardDrive, Info } from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';

export const DesktopStatusBar: React.FC = () => {
  const { executiveMetrics, equipments, activeGhosts } = useGhostData();

  return (
    <footer className="h-6 bg-[#080E10] border-t border-[#1D353A] flex items-center justify-between px-3 text-[10px] text-slate-400 select-none z-30">
      
      {/* Left: Simulation Notice & Academic Scope */}
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 text-[#46C590] font-semibold">
          <ShieldCheck className="w-3 h-3" />
          <span>UCSAL Pituaçu</span>
        </span>
        <span className="text-[#24444A]">|</span>
        <span className="text-slate-500 hidden sm:inline">
          Ambiente de gestão energética institucional — Dados simulados para fins acadêmicos e demonstrativos.
        </span>
      </div>

      {/* Right: Telemetry & System Stats */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3 h-3 text-slate-500" />
          <span>{equipments.length} Equipamentos Monitorados</span>
        </div>

        <span className="text-[#24444A]">|</span>

        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${activeGhosts.length > 0 ? 'bg-amber-400 animate-pulse' : 'bg-[#46C590]'}`} />
          <span className={activeGhosts.length > 0 ? 'text-amber-400 font-semibold' : 'text-slate-400'}>
            {activeGhosts.length} Eventos Pendentes
          </span>
        </div>

        <span className="text-[#24444A]">|</span>

        <div className="flex items-center gap-1 text-slate-500 hidden md:flex">
          <Database className="w-3 h-3 text-[#46C590]" />
          <span>PostgreSQL Gateway Online</span>
        </div>
      </div>
    </footer>
  );
};
