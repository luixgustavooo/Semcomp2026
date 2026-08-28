import React from 'react';
import {
  LayoutDashboard,
  Activity,
  Layers,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Leaf,
  Lightbulb,
  FileText,
  Settings,
  Building,
  Shield,
  Zap,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';
import { DesktopModule } from '../../types';

export const DesktopSidebar: React.FC = () => {
  const { activeModule, setActiveModule, activeGhosts, executiveMetrics } = useGhostData();

  const navigationModules: {
    id: DesktopModule;
    label: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    badgeVariant?: 'red' | 'green' | 'neutral';
  }[] = [
    {
      id: 'overview',
      label: 'Visão Geral',
      description: 'Resumo institucional executivo',
      icon: LayoutDashboard,
    },
    {
      id: 'monitoring',
      label: 'Monitoramento Energético',
      description: 'Demanda e curvas por bloco',
      icon: Activity,
    },
    {
      id: 'environments',
      label: 'Ambientes & Blocos',
      description: 'Hierarquia e políticas',
      icon: Layers,
    },
    {
      id: 'ghost-events',
      label: 'Ghost Events',
      description: 'Desperdícios detectados',
      icon: AlertTriangle,
      badge: activeGhosts.length > 0 ? activeGhosts.length : undefined,
      badgeVariant: 'red',
    },
    {
      id: 'analysis',
      label: 'Análise de Consumo',
      description: 'Tendências e comparações',
      icon: BarChart3,
    },
    {
      id: 'avoided-energy',
      label: 'Energia Evitada',
      description: 'Auditoria de intervenções',
      icon: CheckCircle2,
    },
    {
      id: 'environmental-impact',
      label: 'Impacto Ambiental',
      description: 'Emissões de CO₂e',
      icon: Leaf,
    },
    {
      id: 'recommendations',
      label: 'Recomendações Eco',
      description: 'Otimizações sugeridas',
      icon: Lightbulb,
    },
    {
      id: 'reports',
      label: 'Relatórios Gerenciais',
      description: 'Exportação e consolidados',
      icon: FileText,
    },
    {
      id: 'settings',
      label: 'Configurações',
      description: 'Parâmetros e tarifas',
      icon: Settings,
    },
  ];

  return (
    <aside className="w-64 shrink-0 bg-[#0C1517] border-r border-[#1D353A] flex flex-col justify-between p-2.5 h-[calc(100vh-66px)] sticky top-[40px] select-none text-xs">
      <div className="space-y-4">
        
        {/* Institutional Campus Header Badge */}
        <div className="px-3 py-2 rounded-xl bg-[#112023] border border-[#1D353A] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-[#46C590] tracking-wider">
              UCSAL — Campus Pituaçu
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#46C590]" />
          </div>
          <div className="text-[11px] text-slate-300 font-semibold truncate">
            Gestão de Eficiência Energética
          </div>
        </div>

        {/* Modules Navigation Menu */}
        <nav className="space-y-0.5">
          <div className="px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-500">
            Módulos do Sistema
          </div>

          {navigationModules.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveModule(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all group text-left ${
                  isActive
                    ? 'bg-[#46C590]/15 text-[#46C590] border border-[#46C590]/40 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#112023]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-[#46C590]' : 'text-slate-400 group-hover:text-[#46C590]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${
                      item.badgeVariant === 'red'
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                        : 'bg-[#46C590]/20 text-[#46C590] border-[#46C590]/40'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer Performance Widget */}
      <div className="pt-3 border-t border-[#1D353A] space-y-2">
        <div className="p-2.5 rounded-lg bg-[#112023] border border-[#1D353A] space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span className="font-bold">Índice de Eficiência:</span>
            <span className="font-mono font-bold text-[#46C590]">
              {executiveMetrics.energyEfficiencyIndex}%
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#182A2E] overflow-hidden">
            <div
              className="h-full bg-[#46C590] transition-all duration-500"
              style={{ width: `${executiveMetrics.energyEfficiencyIndex}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[9px] text-slate-500">
            <span>Demanda: {executiveMetrics.currentDemandKw} kW</span>
            <span>Evitável: {executiveMetrics.potentiallyWastedKwhToday} kWh</span>
          </div>
        </div>

        <div className="text-[9px] text-slate-500 text-center">
          ENERGYGHOST v2.4 • UCSAL Pituaçu
        </div>
      </div>
    </aside>
  );
};
