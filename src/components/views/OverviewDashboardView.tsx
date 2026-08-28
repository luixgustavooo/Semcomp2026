import React from 'react';
import {
  Zap,
  TrendingDown,
  DollarSign,
  Leaf,
  AlertTriangle,
  CheckCircle2,
  Building,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Activity,
  Layers,
  Clock,
  Flame,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
  BarChart,
  Bar,
} from 'recharts';
import { useGhostData } from '../../context/GhostDataContext';

export const OverviewDashboardView: React.FC = () => {
  const {
    executiveMetrics,
    blockSummaries,
    activeGhosts,
    hourlyConsumption,
    setSelectedGhost,
    resolveGhostEvent,
    setActiveModule,
  } = useGhostData();

  const CustomChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="p-3 rounded-xl bg-[#112023]/95 border border-[#46C590]/40 shadow-xl backdrop-blur-md text-xs space-y-1">
          <div className="flex items-center justify-between gap-4 border-b border-[#1D353A] pb-1 font-bold text-white">
            <span>Horário: {label}</span>
            {data.hasAnomaly && (
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-400 font-mono">
                DESPERDÍCIO DETECTADO
              </span>
            )}
          </div>
          <div className="flex items-center justify-between gap-4 text-slate-300">
            <span>Demanda Medida:</span>
            <span className="font-bold text-white">{data.actualDemandKw} kW</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-[#46C590]">
            <span>Baseline de Referência:</span>
            <span className="font-bold text-white">{data.expectedBaselineKw} kW</span>
          </div>
          {data.hasAnomaly && (
            <div className="flex items-center justify-between gap-4 text-amber-400 font-bold border-t border-[#1D353A] pt-1">
              <span>Energia Evitável:</span>
              <span>+{data.wastedDemandKw} kW</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      
      {/* Executive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Painel Executivo de Gestão Energética
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Visão Geral do Desempenho Institucional
          </h1>
          <p className="text-xs text-slate-400">
            Universidade Católica do Salvador — UCSAL (Campus Pituaçu)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveModule('ghost-events')}
            className="px-3 py-1.5 rounded-lg bg-[#16292D] hover:bg-[#1D353A] border border-[#24444A] text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>{activeGhosts.length} Eventos Pendentes</span>
          </button>

          <button
            onClick={() => setActiveModule('reports')}
            className="px-3 py-1.5 rounded-lg bg-[#46C590] hover:bg-[#3db080] text-[#0C1517] text-xs font-bold transition-all shadow-mint-sm flex items-center gap-1.5"
          >
            <span>Emitir Relatório Consolidado</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Row 1: Primary Technical KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Current Demand */}
        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Consumo Energético Atual</span>
            <Zap className="w-4 h-4 text-[#46C590]" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-white">{executiveMetrics.currentDemandKw}</span>
            <span className="text-xs font-semibold text-slate-400">kW</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-amber-400 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            <span>+{(executiveMetrics.currentDemandKw - executiveMetrics.expectedDemandKw).toFixed(1)} kW acima da referência</span>
          </div>
        </div>

        {/* Expected Demand */}
        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Consumo Esperado (Baseline)</span>
            <TrendingDown className="w-4 h-4 text-[#46C590]" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-[#46C590]">{executiveMetrics.expectedDemandKw}</span>
            <span className="text-xs font-semibold text-slate-400">kW</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Baseado na ocupação e horário dos blocos
          </p>
        </div>

        {/* Potentially Wasted Today */}
        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Energia Potencialmente Desperdiçada</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-amber-400">{executiveMetrics.potentiallyWastedKwhToday}</span>
            <span className="text-xs font-semibold text-slate-400">kWh</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Impacto financeiro: <strong className="text-amber-400">R$ {executiveMetrics.avoidableCostTodayBrl.toFixed(2)}</strong>
          </p>
        </div>

        {/* Avoided Energy by EnergyGhost */}
        <div className="p-4 rounded-xl bg-[#112023] border border-[#46C590]/40 space-y-2 shadow-mint-sm">
          <div className="flex items-center justify-between text-[#46C590] text-xs font-bold">
            <span>Energia Evitada pelo Sistema</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-white">{executiveMetrics.avoidedEnergyToDateKwh}</span>
            <span className="text-xs font-semibold text-slate-400">kWh</span>
          </div>
          <p className="text-[11px] text-[#46C590] font-semibold">
            R$ {executiveMetrics.avoidedCostToDateBrl.toFixed(2)} recuperados institucionalmente
          </p>
        </div>
      </div>

      {/* Row 2: Secondary Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-3.5 rounded-xl bg-[#112023] border border-[#1D353A]">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Taxa de Desperdício</span>
          <div className="text-lg font-black text-amber-400 mt-0.5">{executiveMetrics.wasteRatePercentage}%</div>
          <span className="text-[10px] text-slate-500">Do total consumido hoje</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#112023] border border-[#1D353A]">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Índice de Eficiência</span>
          <div className="text-lg font-black text-[#46C590] mt-0.5">{executiveMetrics.energyEfficiencyIndex}%</div>
          <span className="text-[10px] text-slate-500">Desempenho operacional</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#112023] border border-[#1D353A]">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Emissões Associadas</span>
          <div className="text-lg font-black text-teal-400 mt-0.5">{executiveMetrics.associatedCo2TodayKg} <span className="text-xs font-normal text-slate-400">kg CO₂e</span></div>
          <span className="text-[10px] text-slate-500">{executiveMetrics.avoidedCo2ToDateKg} kg CO₂e evitados</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#112023] border border-[#1D353A]">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Economia Mensal Estimada</span>
          <div className="text-lg font-black text-white mt-0.5">R$ {executiveMetrics.potentialMonthlySavingsBrl.toLocaleString('pt-BR')}</div>
          <span className="text-[10px] text-[#46C590]">R$ {executiveMetrics.potentialAnnualSavingsBrl.toLocaleString('pt-BR')}/ano</span>
        </div>
      </div>

      {/* Row 3: Hourly Curve Chart & Block Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* 2 Cols: Recharts Curve */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3">
          <div className="flex items-center justify-between border-b border-[#1D353A] pb-2.5">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Curva de Carga Horária vs. Linha de Base Operacional
              </h3>
              <p className="text-[11px] text-slate-400">
                Acompanhamento contínuo da demanda em kW nas últimas 24 horas.
              </p>
            </div>

            <div className="flex items-center gap-3 text-[11px]">
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
                <span>Demanda Medida (kW)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-1 bg-[#46C590] rounded-sm" />
                <span>Baseline Esperado (kW)</span>
              </div>
            </div>
          </div>

          <div className="h-60 w-full pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyConsumption} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#46C590" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#46C590" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#182A2E" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} unit=" kW" />
                <Tooltip content={<CustomChartTooltip />} />

                <ReferenceArea x1="18:00" x2="22:00" stroke="rgba(245, 158, 11, 0.3)" fill="rgba(245, 158, 11, 0.06)" />

                <Area
                  type="monotone"
                  dataKey="actualDemandKw"
                  stroke="#F59E0B"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorActual)"
                  name="Demanda Medida"
                />
                <Line
                  type="monotone"
                  dataKey="expectedBaselineKw"
                  stroke="#46C590"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                  name="Baseline"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 1 Col: Comparison Between Campus Blocks */}
        <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3 flex flex-col justify-between">
          <div className="border-b border-[#1D353A] pb-2.5">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Comparação entre Blocos do Campus
            </h3>
            <p className="text-[11px] text-slate-400">
              Desempenho energético e taxa de desperdício.
            </p>
          </div>

          <div className="space-y-2.5 my-auto">
            {blockSummaries.map((b) => (
              <div key={b.blockId} className="p-2.5 rounded-lg bg-[#16292D] border border-[#1D353A] space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-white truncate">{b.name}</span>
                  <span className={b.activeEventsCount > 0 ? 'text-amber-400' : 'text-[#46C590]'}>
                    {b.currentDemandKw} kW
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>Desperdício: {b.wastedKwhToday} kWh ({b.wasteRatePercent}%)</span>
                  <span>Eficiência: {b.efficiencyIndex}%</span>
                </div>
                <div className="w-full h-1 rounded-full bg-[#0C1517] overflow-hidden">
                  <div
                    className={`h-full ${b.efficiencyIndex >= 85 ? 'bg-[#46C590]' : 'bg-amber-400'}`}
                    style={{ width: `${b.efficiencyIndex}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveModule('analysis')}
            className="w-full py-1.5 rounded-lg bg-[#16292D] hover:bg-[#1D353A] text-slate-300 text-xs font-semibold text-center transition-colors"
          >
            Acessar Análise Detalhada →
          </button>
        </div>
      </div>

      {/* Row 4: Active Detected Ghost Events Audit List */}
      <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3">
        <div className="flex items-center justify-between border-b border-[#1D353A] pb-2.5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Desperdícios Energéticos Potenciais Detectados (Ghost Events Ativos)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            {activeGhosts.length} ocorrências identificadas
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeGhosts.slice(0, 4).map((event) => (
            <div
              key={event.id}
              className="p-3.5 rounded-xl bg-[#16292D] border border-[#1D353A] hover:border-[#46C590]/40 transition-colors space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {event.type}
                </span>
                <span className="text-[10px] font-mono text-slate-400 font-semibold">{event.id}</span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white">{event.equipmentName}</h4>
                <p className="text-[11px] text-slate-400">{event.zoneName} • {event.blockName}</p>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed italic">
                "{event.technicalDiagnosis.summary}"
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-[#1D353A] text-xs">
                <span className="text-[#46C590] font-bold font-mono">
                  Evitável: {event.wastedKWh} kWh (R$ {event.financialImpactBrl.toFixed(2)})
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setSelectedGhost(event)}
                    className="px-2.5 py-1 rounded bg-[#112023] hover:bg-[#1D353A] text-slate-300 text-[11px] font-semibold border border-[#24444A]"
                  >
                    Examinar Diagnóstico
                  </button>

                  <button
                    onClick={() => resolveGhostEvent(event.id)}
                    className="px-2.5 py-1 rounded bg-[#46C590] hover:bg-[#3db080] text-[#0C1517] text-[11px] font-bold"
                  >
                    Aplicar Intervenção
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
