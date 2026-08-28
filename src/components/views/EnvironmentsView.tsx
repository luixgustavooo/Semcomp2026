import React, { useState } from 'react';
import {
  Layers,
  Building,
  Users,
  Thermometer,
  Clock,
  Cpu,
  Edit2,
  Shield,
  Search,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';
import { Zone, Equipment, BlockId } from '../../types';

export const EnvironmentsView: React.FC = () => {
  const { blocks, zones, equipments, updateDevicePolicy } = useGhostData();
  const [selectedBlock, setSelectedBlock] = useState<BlockId | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingPolicyEquipment, setEditingPolicyEquipment] = useState<Equipment | null>(null);

  const filteredZones = zones.filter((z) => {
    const matchesBlock = selectedBlock === 'ALL' || z.blockId === selectedBlock;
    const matchesSearch = z.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesBlock && matchesSearch;
  });

  const getZoneEquipments = (zoneId: string) => {
    return equipments.filter((e) => e.zoneId === zoneId);
  };

  const handleSavePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPolicyEquipment) return;

    updateDevicePolicy(editingPolicyEquipment.id, {
      maxIdleMinutes: Number(editingPolicyEquipment.policy.maxIdleMinutes),
      allowedOutsideHours: editingPolicyEquipment.policy.allowedOutsideHours,
    });
    setEditingPolicyEquipment(null);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Cadastro Institucional & Políticas
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Ambientes & Equipamentos (Campus Pituaçu)
          </h1>
          <p className="text-xs text-slate-400">
            Hierarquia de blocos, salas de aula, laboratórios acadêmicos e parâmetros operacionais de ociosidade.
          </p>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Filtrar por nome de sala..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#112023] border border-[#1D353A] text-white text-xs placeholder-slate-500 focus:outline-none focus:border-[#46C590]"
          />
        </div>
      </div>

      {/* Block Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedBlock('ALL')}
          className={`px-3.5 py-2 rounded-lg font-bold transition-colors ${
            selectedBlock === 'ALL'
              ? 'bg-[#46C590] text-[#0C1517]'
              : 'bg-[#112023] text-slate-400 hover:text-white border border-[#1D353A]'
          }`}
        >
          Todos os Blocos ({zones.length} Ambientes)
        </button>

        {blocks.map((b) => (
          <button
            key={b.id}
            onClick={() => setSelectedBlock(b.id)}
            className={`px-3.5 py-2 rounded-lg font-bold transition-colors ${
              selectedBlock === b.id
                ? 'bg-[#46C590] text-[#0C1517]'
                : 'bg-[#112023] text-slate-400 hover:text-white border border-[#1D353A]'
            }`}
          >
            {b.name.split('—')[0].trim()}
          </button>
        ))}
      </div>

      {/* Zones Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredZones.map((zone) => {
          const zoneEquips = getZoneEquipments(zone.id);
          const totalPowerKw = (zoneEquips.reduce((sum, e) => sum + e.currentPowerWatts, 0) / 1000).toFixed(2);

          return (
            <div
              key={zone.id}
              className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3 shadow-card-elevated"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#182A2E] pb-2.5">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#46C590] tracking-wider block">
                    {zone.blockName} • {zone.floor}º Pavimento
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">{zone.name}</h3>
                </div>

                <span className="px-2 py-0.5 rounded bg-[#16292D] text-slate-300 font-mono text-[10px]">
                  {zone.type}
                </span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-4 gap-2 py-1 text-center border-b border-[#182A2E]">
                <div className="p-1.5 rounded-lg bg-[#16292D]">
                  <span className="text-[9px] text-slate-400 uppercase block">Ocupação</span>
                  <span className="font-bold text-white font-mono">{zone.currentOccupancy}/{zone.occupancyCapacity}p</span>
                </div>
                <div className="p-1.5 rounded-lg bg-[#16292D]">
                  <span className="text-[9px] text-slate-400 uppercase block">Temperatura</span>
                  <span className="font-bold text-[#46C590] font-mono">{zone.temperatureC}°C</span>
                </div>
                <div className="p-1.5 rounded-lg bg-[#16292D]">
                  <span className="text-[9px] text-slate-400 uppercase block">Horário</span>
                  <span className="font-bold text-slate-300 font-mono">{zone.operatingStart}-{zone.operatingEnd}</span>
                </div>
                <div className="p-1.5 rounded-lg bg-[#16292D]">
                  <span className="text-[9px] text-slate-400 uppercase block">Demanda Total</span>
                  <span className="font-bold text-white font-mono">{totalPowerKw} kW</span>
                </div>
              </div>

              {/* Equipments in this zone */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  Equipamentos & Políticas Associadas ({zoneEquips.length})
                </span>

                {zoneEquips.map((eq) => (
                  <div
                    key={eq.id}
                    className="p-2.5 rounded-lg bg-[#16292D] border border-[#1D353A] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-white">{eq.name}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Potência: {(eq.currentPowerWatts / 1000).toFixed(2)} kW • Standby Limite: {eq.standbyThresholdW}W • Max Idle: <strong>{eq.policy.maxIdleMinutes} min</strong>
                      </div>
                    </div>

                    <button
                      onClick={() => setEditingPolicyEquipment(eq)}
                      className="p-1.5 rounded-lg bg-[#112023] hover:bg-[#1D353A] text-slate-300 hover:text-[#46C590] border border-[#1D353A] transition-colors"
                      title="Editar Política de Ociosidade"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Policy Modal */}
      {editingPolicyEquipment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#112023] border border-[#46C590]/40 p-5 space-y-4 shadow-2xl">
            <h3 className="text-sm font-bold text-white">
              Configurar DevicePolicy: {editingPolicyEquipment.name}
            </h3>

            <form onSubmit={handleSavePolicy} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase mb-1 text-[10px]">
                  Tolerância de Ociosidade sem Presença (maxIdleMinutes)
                </label>
                <input
                  type="number"
                  min="5"
                  max="180"
                  value={editingPolicyEquipment.policy.maxIdleMinutes}
                  onChange={(e) =>
                    setEditingPolicyEquipment({
                      ...editingPolicyEquipment,
                      policy: {
                        ...editingPolicyEquipment.policy,
                        maxIdleMinutes: Number(e.target.value),
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#16292D] border border-[#1D353A] text-white focus:outline-none focus:border-[#46C590]"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Tempo máximo que o equipamento pode operar com o ambiente vago antes de gerar um Ghost Event.
                </span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-300">Permitir Consumo Fora de Horário (allowedOutsideHours)</span>
                <input
                  type="checkbox"
                  checked={editingPolicyEquipment.policy.allowedOutsideHours}
                  onChange={(e) =>
                    setEditingPolicyEquipment({
                      ...editingPolicyEquipment,
                      policy: {
                        ...editingPolicyEquipment.policy,
                        allowedOutsideHours: e.target.checked,
                      },
                    })
                  }
                  className="accent-[#46C590] w-4 h-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#1D353A]">
                <button
                  type="button"
                  onClick={() => setEditingPolicyEquipment(null)}
                  className="px-3 py-1.5 rounded-lg bg-[#16292D] text-slate-300 hover:bg-[#1D353A]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#46C590] text-[#0C1517] font-bold"
                >
                  Salvar Parâmetros
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
