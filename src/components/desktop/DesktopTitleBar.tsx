import React, { useState, useEffect } from 'react';
import {
  Building,
  ShieldCheck,
  Bell,
  Wifi,
  Minus,
  Square,
  X,
  User,
  ChevronRight,
  Database,
} from 'lucide-react';
import { DesktopLogo } from './DesktopLogo';
import { useGhostData } from '../../context/GhostDataContext';

export const DesktopTitleBar: React.FC = () => {
  const { institution, activeModule, activeGhosts } = useGhostData();
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleDateString('pt-BR', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const getModuleTitle = () => {
    switch (activeModule) {
      case 'overview':
        return 'Visão Geral do Desempenho Energético';
      case 'monitoring':
        return 'Monitoramento em Tempo Real por Bloco';
      case 'environments':
        return 'Hierarquia de Ambientes & Políticas Operacionais';
      case 'ghost-events':
        return 'Auditoria de Desperdícios Energéticos (Ghost Events)';
      case 'analysis':
        return 'Análise Comparativa de Demanda & Padrões de Carga';
      case 'avoided-energy':
        return 'Registro Auditado de Intervenções (Energia Evitada)';
      case 'environmental-impact':
        return 'Relatório de Emissões de CO₂e & Sustentabilidade';
      case 'recommendations':
        return 'Central de Recomendações de Eficiência Energética';
      case 'reports':
        return 'Geração de Relatórios Gerenciais Consolidados';
      case 'settings':
        return 'Configurações do Sistema & Parâmetros Institucionais';
      default:
        return 'Visão Geral';
    }
  };

  return (
    <div className="h-10 bg-[#0A1214] border-b border-[#1D353A] flex items-center justify-between px-3 select-none text-xs text-slate-300">
      
      {/* Left: Desktop Software Branding */}
      <div className="flex items-center gap-2.5">
        <DesktopLogo size={20} />
        <div className="flex items-center gap-1.5 font-bold tracking-tight text-white text-xs">
          <span>ENERGYGHOST</span>
          <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-[#46C590]/15 text-[#46C590] border border-[#46C590]/30">
            ENTERPRISE v2.4
          </span>
        </div>

        <span className="text-[#24444A]">|</span>

        {/* Current Active Module Breadcrumb */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] text-slate-400">
          <span className="text-slate-300 font-semibold">{institution.name.split('—')[0].trim()}</span>
          <ChevronRight className="w-3 h-3 text-slate-500" />
          <span className="text-[#46C590] font-medium">{getModuleTitle()}</span>
        </div>
      </div>

      {/* Center: Institutional Node */}
      <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-400 bg-[#112023] px-3 py-0.5 rounded-md border border-[#1D353A]">
        <Building className="w-3 h-3 text-[#46C590]" />
        <span>{institution.campus}</span>
        <span className="text-slate-600">•</span>
        <span className="text-slate-400">Tarifa A4: R$ {institution.tariffPerKwh.toFixed(3)}/kWh</span>
      </div>

      {/* Right: System Status & Native Window Controls */}
      <div className="flex items-center gap-3">
        {/* Telemetry Status */}
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400">
          <span className="w-2 h-2 rounded-full bg-[#46C590] animate-pulse" />
          <span>Telemetria Conectada</span>
        </div>

        {/* System Time */}
        <div className="hidden md:block font-mono text-[11px] text-slate-400">
          {time}
        </div>

        {/* User Identity */}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-200 bg-[#132023] px-2 py-0.5 rounded border border-[#1D353A]">
          <User className="w-3 h-3 text-[#46C590]" />
          <span className="font-semibold hidden lg:inline">Eng. Gabriel Santana</span>
          <span className="text-[9px] text-[#46C590] font-mono hidden sm:inline">(GESTOR)</span>
        </div>

        <span className="text-[#24444A]">|</span>

        {/* Native Window Action Buttons */}
        <div className="flex items-center gap-1 text-slate-400">
          <button
            className="w-6 h-6 rounded hover:bg-[#1D353A] flex items-center justify-center transition-colors"
            title="Minimizar Janela"
          >
            <Minus className="w-3 h-3" />
          </button>
          <button
            className="w-6 h-6 rounded hover:bg-[#1D353A] flex items-center justify-center transition-colors"
            title="Maximizar / Restaurar Janela"
          >
            <Square className="w-2.5 h-2.5" />
          </button>
          <button
            className="w-6 h-6 rounded hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
            title="Fechar Aplicação"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
