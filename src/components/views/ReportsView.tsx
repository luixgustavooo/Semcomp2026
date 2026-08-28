import React, { useState } from 'react';
import {
  FileText,
  Download,
  Calendar,
  Building,
  CheckCircle2,
  Printer,
  Share2,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';
import { BlockId } from '../../types';

export const ReportsView: React.FC = () => {
  const { institution, blocks, executiveMetrics, blockSummaries } = useGhostData();
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month'>('today');
  const [selectedBlock, setSelectedBlock] = useState<BlockId | 'ALL'>('ALL');
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  const handleExport = (type: 'PDF' | 'XLSX') => {
    setIsExporting(true);
    setExportMessage(`Gerando relatório consolidado em formato ${type}...`);
    setTimeout(() => {
      setIsExporting(false);
      setExportMessage(`Relatório institucional da UCSAL emitido com sucesso (${type}).`);
      setTimeout(() => setExportMessage(null), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Gestão Documental & Prestação de Contas
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Relatórios Gerenciais de Desempenho Energético
          </h1>
          <p className="text-xs text-slate-400">
            Consolidação de indicadores técnicos para a Reitoria e Gerência de Facilities da UCSAL Pituaçu.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('PDF')}
            disabled={isExporting}
            className="px-3 py-1.5 rounded-lg bg-[#46C590] hover:bg-[#3db080] text-[#0C1517] font-bold transition-all shadow-mint-sm flex items-center gap-1.5 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar PDF</span>
          </button>

          <button
            onClick={() => handleExport('XLSX')}
            disabled={isExporting}
            className="px-3 py-1.5 rounded-lg bg-[#16292D] hover:bg-[#1D353A] border border-[#24444A] text-slate-200 font-semibold transition-colors flex items-center gap-1.5 disabled:opacity-50"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Exportar XLSX</span>
          </button>
        </div>
      </div>

      {exportMessage && (
        <div className="p-3 rounded-xl bg-[#112023] border border-[#46C590]/50 text-[#46C590] font-semibold text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{exportMessage}</span>
        </div>
      )}

      {/* Filter Controls */}
      <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-slate-400 font-bold uppercase text-[10px]">Período:</span>
          {(['today', 'week', 'month'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPeriod(p)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                selectedPeriod === p
                  ? 'bg-[#46C590] text-[#0C1517]'
                  : 'bg-[#16292D] text-slate-300 hover:text-white'
              }`}
            >
              {p === 'today' ? 'Diário (Hoje)' : p === 'week' ? 'Semanal' : 'Mensal'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-slate-400 font-bold uppercase text-[10px]">Bloco:</span>
          <select
            value={selectedBlock}
            onChange={(e) => setSelectedBlock(e.target.value as any)}
            className="px-3 py-1.5 rounded-lg bg-[#16292D] border border-[#1D353A] text-slate-200 text-xs focus:outline-none focus:border-[#46C590]"
          >
            <option value="ALL">Todo o Campus Pituaçu</option>
            <option value="BLOCO_A">Bloco A</option>
            <option value="BLOCO_B">Bloco B</option>
            <option value="BIBLIOTECA">Biblioteca Pe. Antônio Vieira</option>
            <option value="ADMINISTRATIVO">Prédio Administrativo</option>
          </select>
        </div>
      </div>

      {/* Report Preview Document Canvas */}
      <div className="p-6 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-5 shadow-card-elevated">
        {/* Document Header */}
        <div className="flex items-start justify-between border-b border-[#182A2E] pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase text-[#46C590] tracking-widest block">
              Relatório Executivo de Auditoria Energética
            </span>
            <h2 className="text-base font-black text-white mt-0.5">
              Universidade Católica do Salvador — UCSAL
            </h2>
            <p className="text-slate-400 text-[11px]">
              Unidade: {institution.campus} • Período de Apuração: {selectedPeriod === 'today' ? 'Hoje (Tempo Real)' : selectedPeriod === 'week' ? 'Últimos 7 Dias' : 'Mês Corrente'}
            </p>
          </div>

          <div className="text-right text-[11px] text-slate-400 font-mono">
            <div>Emissão: {new Date().toLocaleDateString('pt-BR')}</div>
            <div className="text-[#46C590] font-bold">STATUS: AUDITADO</div>
          </div>
        </div>

        {/* Executive Summary Numbers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded-lg bg-[#16292D] border border-[#1D353A]">
            <span className="text-[10px] text-slate-400 uppercase block">Demanda Média Medida</span>
            <span className="text-base font-bold text-white font-mono">{executiveMetrics.currentDemandKw} kW</span>
          </div>
          <div className="p-3 rounded-lg bg-[#16292D] border border-[#1D353A]">
            <span className="text-[10px] text-slate-400 uppercase block">Consumo Diário Total</span>
            <span className="text-base font-bold text-white font-mono">{executiveMetrics.dailyAccumulatedKwh} kWh</span>
          </div>
          <div className="p-3 rounded-lg bg-[#16292D] border border-[#1D353A]">
            <span className="text-[10px] text-slate-400 uppercase block">Energia Evitada</span>
            <span className="text-base font-bold text-[#46C590] font-mono">{executiveMetrics.avoidedEnergyToDateKwh} kWh</span>
          </div>
          <div className="p-3 rounded-lg bg-[#16292D] border border-[#1D353A]">
            <span className="text-[10px] text-slate-400 uppercase block">Economia Financeira</span>
            <span className="text-base font-bold text-[#46C590] font-mono">R$ {executiveMetrics.avoidedCostToDateBrl.toFixed(2)}</span>
          </div>
        </div>

        {/* Breakdown by Block Table */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Detalhamento por Bloco Operacional
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#16292D] text-slate-400 uppercase text-[10px] font-bold tracking-wider border-b border-[#1D353A]">
                <tr>
                  <th className="px-3 py-2">Bloco</th>
                  <th className="px-3 py-2">Demanda Atual</th>
                  <th className="px-3 py-2">Referência Esperada</th>
                  <th className="px-3 py-2">Desperdício Identificado</th>
                  <th className="px-3 py-2">Índice de Eficiência</th>
                  <th className="px-3 py-2 text-right">Ocorrências Ativas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#182A2E] text-slate-300">
                {blockSummaries.map((b) => (
                  <tr key={b.blockId}>
                    <td className="px-3 py-2.5 font-bold text-white">{b.name}</td>
                    <td className="px-3 py-2.5 font-mono">{b.currentDemandKw} kW</td>
                    <td className="px-3 py-2.5 font-mono text-slate-400">{b.expectedDemandKw} kW</td>
                    <td className="px-3 py-2.5 font-mono text-amber-400">{b.wastedKwhToday} kWh ({b.wasteRatePercent}%)</td>
                    <td className="px-3 py-2.5 font-bold text-[#46C590]">{b.efficiencyIndex}%</td>
                    <td className="px-3 py-2.5 text-right font-mono">{b.activeEventsCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
