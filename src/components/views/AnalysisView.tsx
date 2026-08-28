import React, { useState } from 'react';
import {
  BarChart3,
  PieChart as PieIcon,
  TrendingDown,
  Calendar,
  Layers,
  Zap,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useGhostData } from '../../context/GhostDataContext';

const CATEGORY_DISTRIBUTION = [
  { name: 'Climatização (VRF / Split)', value: 52, color: '#46C590' },
  { name: 'Computação & Laboratórios', value: 24, color: '#38BDF8' },
  { name: 'Iluminação Institucional', value: 12, color: '#F59E0B' },
  { name: 'Data Center & Servidores Core', value: 8, color: '#818CF8' },
  { name: 'Outras Cargas Auxiliares', value: 4, color: '#64748B' },
];

const WASTE_ROOT_CAUSES = [
  { name: 'Salas Vazias com Ar Ligado', value: 46, color: '#EF4444' },
  { name: 'Pós-Expediente Noturno (após 22:30)', value: 26, color: '#F59E0B' },
  { name: 'Equipamentos no Final de Semana', value: 16, color: '#818CF8' },
  { name: 'Standby / Fusores de Impressão', value: 8, color: '#06B6D4' },
  { name: 'Outros Fatores', value: 4, color: '#64748B' },
];

const WEEKLY_UCSAL_SERIES = [
  { day: 'Segunda', consumoKwh: 480.5, desperdicioKwh: 42.1, custoEvitavel: 40.62 },
  { day: 'Terça', consumoKwh: 510.0, desperdicioKwh: 38.5, custoEvitavel: 37.15 },
  { day: 'Quarta', consumoKwh: 535.2, desperdicioKwh: 46.2, custoEvitavel: 44.58 },
  { day: 'Quinta', consumoKwh: 495.0, desperdicioKwh: 31.4, custoEvitavel: 30.30 },
  { day: 'Sexta', consumoKwh: 520.4, desperdicioKwh: 52.8, custoEvitavel: 50.95 },
  { day: 'Sábado', consumoKwh: 125.0, desperdicioKwh: 18.2, custoEvitavel: 17.56 },
  { day: 'Domingo', consumoKwh: 85.0, desperdicioKwh: 14.5, custoEvitavel: 13.99 },
];

export const AnalysisView: React.FC = () => {
  const { executiveMetrics, blockSummaries } = useGhostData();

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Inteligência Analítica & Padrões
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Análise de Consumo & Tendências Energéticas
          </h1>
          <p className="text-xs text-slate-400">
            Diagnóstico estratificado por categoria de carga, causa raiz e perfil semanal da UCSAL Pituaçu.
          </p>
        </div>
      </div>

      {/* Row 1: Donut Charts (Category vs Cause) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* Category Breakdown */}
        <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3 shadow-card-elevated">
          <div className="border-b border-[#182A2E] pb-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Distribuição da Demanda por Categoria de Equipamento
            </h3>
            <p className="text-[11px] text-slate-400">Participação percentual na carga total do campus</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {CATEGORY_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`${val}% do consumo total`, 'Participação']}
                  contentStyle={{ backgroundColor: '#112023', borderColor: '#1D353A', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#182A2E]">
            {CATEGORY_DISTRIBUTION.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 text-[11px]">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-300 truncate">{item.name}</span>
                <span className="font-bold text-white ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cause Root Breakdown */}
        <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3 shadow-card-elevated">
          <div className="border-b border-[#182A2E] pb-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Estratificação de Causas de Desperdício Identificadas
            </h3>
            <p className="text-[11px] text-slate-400">Origem operacional dos Ghost Events detectados</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={WASTE_ROOT_CAUSES}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {WASTE_ROOT_CAUSES.map((entry, index) => (
                    <Cell key={`cell-cause-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`${val}% das ocorrências`, 'Participação']}
                  contentStyle={{ backgroundColor: '#112023', borderColor: '#1D353A', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#182A2E]">
            {WASTE_ROOT_CAUSES.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 text-[11px]">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-300 truncate">{item.name}</span>
                <span className="font-bold text-white ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Weekly Waste Bar Chart */}
      <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3 shadow-card-elevated">
        <div className="border-b border-[#182A2E] pb-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Histórico Semanal de Energia Potencialmente Desperdiçada
          </h3>
          <p className="text-[11px] text-slate-400">Total de kWh passíveis de eliminação identificados dia a dia</p>
        </div>

        <div className="h-56 w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEKLY_UCSAL_SERIES} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#182A2E" vertical={false} />
              <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} unit=" kWh" />
              <Tooltip
                contentStyle={{ backgroundColor: '#112023', borderColor: '#1D353A', borderRadius: '8px' }}
                formatter={(val: any, name: any) => [
                  name === 'desperdicioKwh' ? `${val} kWh` : `R$ ${val}`,
                  name === 'desperdicioKwh' ? 'Energia Evitável' : 'Impacto Financeiro',
                ]}
              />
              <Bar dataKey="desperdicioKwh" fill="#46C590" radius={[4, 4, 0, 0]} name="Energia Evitável (kWh)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
