import React, { useState } from 'react';
import {
  AlertTriangle,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Zap,
  Building,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';
import { GhostEvent, BlockId, GhostEventType, EventStatus } from '../../types';

export const GhostEventsView: React.FC = () => {
  const { ghostEvents, setSelectedGhost, resolveGhostEvent, blocks } = useGhostData();
  const [searchTerm, setSearchTerm] = useState('');
  const [blockFilter, setBlockFilter] = useState<BlockId | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<EventStatus | 'ALL'>('ALL');

  const filteredEvents = ghostEvents.filter((e) => {
    const matchesSearch =
      e.equipmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.zoneName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBlock = blockFilter === 'ALL' || e.blockId === blockFilter;
    const matchesStatus = statusFilter === 'ALL' || e.status === statusFilter;
    return matchesSearch && matchesBlock && matchesStatus;
  });

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Auditoria de Desperdícios Energéticos
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Gestão de Ghost Events Detectados
          </h1>
          <p className="text-xs text-slate-400">
            Ocorrências de consumo elétrico divergente das regras de ocupação e horários (UCSAL Campus Pituaçu).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-[#112023] border border-[#1D353A] text-slate-300">
            Total Listado: <strong className="text-[#46C590]">{filteredEvents.length}</strong>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por ID (ex: EVT-7041), equipamento ou ambiente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded-lg bg-[#16292D] border border-[#1D353A] text-white text-xs placeholder-slate-500 focus:outline-none focus:border-[#46C590]"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={blockFilter}
            onChange={(e) => setBlockFilter(e.target.value as any)}
            className="px-3 py-1.5 rounded-lg bg-[#16292D] border border-[#1D353A] text-slate-200 text-xs focus:outline-none focus:border-[#46C590]"
          >
            <option value="ALL">Todos os Blocos</option>
            <option value="BLOCO_A">Bloco A</option>
            <option value="BLOCO_B">Bloco B</option>
            <option value="BIBLIOTECA">Biblioteca Central</option>
            <option value="ADMINISTRATIVO">Prédio Administrativo</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-1.5 rounded-lg bg-[#16292D] border border-[#1D353A] text-slate-200 text-xs focus:outline-none focus:border-[#46C590]"
          >
            <option value="ALL">Todos os Status</option>
            <option value="ACTIVE">Ativos</option>
            <option value="RESOLVED">Resolvidos</option>
            <option value="UNDER_REVIEW">Em Revisão</option>
          </select>
        </div>
      </div>

      {/* Events Table */}
      <div className="rounded-2xl bg-[#112023] border border-[#1D353A] overflow-hidden shadow-card-elevated">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#16292D] text-slate-400 uppercase text-[10px] font-bold tracking-wider border-b border-[#1D353A]">
              <tr>
                <th className="px-4 py-3">Código</th>
                <th className="px-4 py-3">Equipamento</th>
                <th className="px-4 py-3">Localização (Bloco & Zona)</th>
                <th className="px-4 py-3">Tipo de Desperdício</th>
                <th className="px-4 py-3">Duração</th>
                <th className="px-4 py-3">Impacto Evitável</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#182A2E] text-slate-300">
              {filteredEvents.map((evt) => {
                const isActive = evt.status === 'ACTIVE';

                return (
                  <tr key={evt.id} className="hover:bg-[#16292D]/40 transition-colors">
                    <td className="px-4 py-3 font-mono font-bold text-white whitespace-nowrap">
                      {evt.id}
                    </td>

                    <td className="px-4 py-3">
                      <div className="font-bold text-white">{evt.equipmentName}</div>
                      <span className="text-[10px] text-slate-500 font-mono">{evt.category}</span>
                    </td>

                    <td className="px-4 py-3 text-slate-400">
                      <div>{evt.zoneName}</div>
                      <span className="text-[10px] text-slate-500">{evt.blockName}</span>
                    </td>

                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#16292D] text-slate-300 border border-[#1D353A]">
                        {evt.type}
                      </span>
                    </td>

                    <td className="px-4 py-3 font-mono text-slate-400">
                      {evt.durationMinutes} min
                    </td>

                    <td className="px-4 py-3 font-mono font-bold text-[#46C590] whitespace-nowrap">
                      {evt.wastedKWh} kWh <span className="text-slate-400 font-normal text-[10px]">(R$ {evt.financialImpactBrl.toFixed(2)})</span>
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isActive
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-[#46C590]/20 text-[#46C590] border border-[#46C590]/30'
                        }`}
                      >
                        {evt.status}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedGhost(evt)}
                          className="px-2.5 py-1 rounded bg-[#16292D] hover:bg-[#1D353A] text-slate-200 border border-[#1D353A] text-[11px] font-semibold"
                        >
                          Diagnóstico
                        </button>

                        {isActive && (
                          <button
                            onClick={() => resolveGhostEvent(evt.id)}
                            className="px-2.5 py-1 rounded bg-[#46C590] hover:bg-[#3db080] text-[#0C1517] text-[11px] font-bold"
                          >
                            Resolver
                          </button>
                        )}
                      </div>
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
