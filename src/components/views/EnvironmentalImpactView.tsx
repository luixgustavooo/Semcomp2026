import React from 'react';
import {
  Leaf,
  ShieldCheck,
  TrendingDown,
  Globe,
  Award,
  Calendar,
  Layers,
} from 'lucide-react';
import { useGhostData } from '../../context/GhostDataContext';

export const EnvironmentalImpactView: React.FC = () => {
  const { executiveMetrics, institution } = useGhostData();

  const treesEquivalent = (executiveMetrics.avoidedCo2ToDateKg / 15).toFixed(1);
  const annualCo2AvoidedEstimate = ((executiveMetrics.potentialAnnualSavingsBrl / institution.tariffPerKwh) * institution.carbonFactorKgPerKwh).toFixed(1);

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1D353A]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#46C590]">
              Sustentabilidade Tecnológica & ESG
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">
            Impacto Ambiental & Emissões de CO₂e
          </h1>
          <p className="text-xs text-slate-400">
            Estimativa de emissões associadas ao desperdício e carbono evitado pelo ENERGYGHOST (UCSAL Campus Pituaçu).
          </p>
        </div>
      </div>

      {/* ESG Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-1">
          <div className="flex items-center justify-between text-teal-400 text-xs font-bold">
            <span>CO₂e Evitado pelo ENERGYGHOST</span>
            <Leaf className="w-4 h-4" />
          </div>
          <div className="text-2xl font-black text-white">
            {executiveMetrics.avoidedCo2ToDateKg} <span className="text-xs font-normal text-slate-400">kg CO₂e</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Equivalente à absorção anual de <strong>{treesEquivalent} árvores</strong>
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-1">
          <div className="flex items-center justify-between text-slate-300 text-xs font-bold">
            <span>Potencial de Redução Anual</span>
            <Globe className="w-4 h-4 text-[#46C590]" />
          </div>
          <div className="text-2xl font-black text-[#46C590]">
            {annualCo2AvoidedEstimate} <span className="text-xs font-normal text-slate-400">kg CO₂e/ano</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Com a resolução contínua dos Ghost Events
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#112023] border border-[#1D353A] space-y-1">
          <div className="flex items-center justify-between text-slate-300 text-xs font-bold">
            <span>Fator de Emissão da Rede</span>
            <ShieldCheck className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {institution.carbonFactorKgPerKwh.toFixed(3)} <span className="text-xs font-normal text-slate-400">kg CO₂e/kWh</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Referência oficial: Sistema Interligado Nacional (MCTIC/ONS)
          </p>
        </div>
      </div>

      {/* Methodology Section */}
      <div className="p-5 rounded-2xl bg-[#112023] border border-[#1D353A] space-y-3">
        <div className="border-b border-[#182A2E] pb-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Metodologia de Cálculo de Emissões Evitadas
          </h3>
          <p className="text-[11px] text-slate-400">
            Como a otimização computacional do consumo reflete na redução da pegada de carbono institucional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="p-3.5 rounded-xl bg-[#16292D] border border-[#1D353A] space-y-1.5">
            <h4 className="font-bold text-white">Fórmula de Conversão:</h4>
            <code className="text-[#46C590] bg-[#112023] px-2 py-1 rounded block font-mono text-[11px]">
              Emissões Evitadas (kg CO₂e) = kWh Evitados × 0.060 kg CO₂e/kWh
            </code>
            <p className="text-slate-400 text-[11px]">
              Utiliza o fator médio mensal de emissão de gases de efeito estufa da matriz elétrica brasileira.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#16292D] border border-[#1D353A] space-y-1.5">
            <h4 className="font-bold text-white">Contribuição Institucional UCSAL:</h4>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Ao eliminar cargas ociosas de condicionadores de ar e laboratórios nos 4 blocos do Campus Pituaçu, a instituição atinge metas de sustentabilidade ambiental alinhadas aos Objetivos de Desenvolvimento Sustentável (ODS 7 e 12).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
