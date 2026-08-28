import React, { useState } from 'react';
import {
  Settings,
  DollarSign,
  Leaf,
  ShieldCheck,
  Building,
  Save,
  CheckCircle2,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';

export const SettingsView: React.FC = () => {
  const { institution, updateInstitutionParameters } = useGhostData();
  const [tariff, setTariff] = useState<number>(institution.tariffPerKwh);
  const [carbonFactor, setCarbonFactor] = useState<number>(institution.carbonFactorKgPerKwh);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateInstitutionParameters({
      tariffPerKwh: Number(tariff),
      carbonFactorKgPerKwh: Number(carbonFactor),
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs max-w-4xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Parâmetros do Sistema
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Configurações Institucionais & Parâmetros de Tarifação
          </h1>
          <p className="text-xs text-slate-400">
            Ajuste de variáveis tarifárias e fatores de emissão aplicados aos cálculos do ENERGYGHOST.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-3 py-1.5 rounded-lg bg-[#46C590]/20 border border-[#46C590]/40 text-[#46C590] font-semibold text-xs flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Parâmetros atualizados com sucesso!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        {/* Card 1: Tarifa e Fator de Emissão */}
        <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-4">
          <div className="border-b border-[#182A2E] pb-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Parâmetros Financeiros & Fatores de Emissão
            </h3>
            <p className="text-[11px] text-slate-400">Variáveis aplicadas no cálculo de impacto monetário e ambiental</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-slate-400 font-bold uppercase text-[10px]">
                Tarifa de Energia Elétrica (R$ / kWh)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">R$</span>
                <input
                  type="number"
                  step="0.001"
                  value={tariff}
                  onChange={(e) => setTariff(Number(e.target.value))}
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#16292D] border border-[#1D353A] text-white font-mono text-xs focus:outline-none focus:border-[#46C590]"
                />
              </div>
              <span className="text-[10px] text-slate-500 block">
                Tarifa comercial média Neoenergia Coelba (Grupo A4 horossazonal).
              </span>
            </div>

            <div className="space-y-1">
              <label className="block text-slate-400 font-bold uppercase text-[10px]">
                Fator de Emissão de Carbono (kg CO₂e / kWh)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.001"
                  value={carbonFactor}
                  onChange={(e) => setCarbonFactor(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg bg-[#16292D] border border-[#1D353A] text-white font-mono text-xs focus:outline-none focus:border-[#46C590]"
                />
              </div>
              <span className="text-[10px] text-slate-500 block">
                Fator médio de emissão do Sistema Interligado Nacional (MCTIC).
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Dados Institucionais */}
        <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-4">
          <div className="border-b border-[#182A2E] pb-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Identificação da Instituição de Ensino
            </h3>
            <p className="text-[11px] text-slate-400">Contexto acadêmico cadastrado na plataforma</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Instituição:</span>
              <div className="font-bold text-white mt-0.5">{institution.name}</div>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Unidade / Campus:</span>
              <div className="font-bold text-white mt-0.5">{institution.campus}</div>
            </div>

            <div className="sm:col-span-2">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Endereço:</span>
              <div className="text-slate-300 mt-0.5">{institution.address}</div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-[#46C590] hover:bg-[#3db080] text-[#0C1517] font-bold shadow-mint-sm transition-all flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Salvar Configurações</span>
          </button>
        </div>
      </form>
    </div>
  );
};
