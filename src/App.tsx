import React from 'react';
import { GhostDataProvider, useGhostData } from './context/GhostDataContext';
import { AuthProvider } from './context/AuthContext';
import { DesktopTitleBar } from './components/desktop/DesktopTitleBar';
import { DesktopSidebar } from './components/desktop/DesktopSidebar';
import { DesktopStatusBar } from './components/desktop/DesktopStatusBar';
import { ToastContainer } from './components/common/ToastContainer';
import { GhostEventDetailModal } from './components/modals/GhostEventDetailModal';

// Module Views
import { OverviewDashboardView } from './components/views/OverviewDashboardView';
import { MonitoringView } from './components/views/MonitoringView';
import { EnvironmentsView } from './components/views/EnvironmentsView';
import { GhostEventsView } from './components/views/GhostEventsView';
import { AnalysisView } from './components/views/AnalysisView';
import { AvoidedEnergyView } from './components/views/AvoidedEnergyView';
import { EnvironmentalImpactView } from './components/views/EnvironmentalImpactView';
import { RecommendationsView } from './components/views/RecommendationsView';
import { ReportsView } from './components/views/ReportsView';
import { SettingsView } from './components/views/SettingsView';

const DesktopAppContent: React.FC = () => {
  const { activeModule, selectedGhost, setSelectedGhost } = useGhostData();

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'overview':
        return <OverviewDashboardView />;
      case 'monitoring':
        return <MonitoringView />;
      case 'environments':
        return <EnvironmentsView />;
      case 'ghost-events':
        return <GhostEventsView />;
      case 'analysis':
        return <AnalysisView />;
      case 'avoided-energy':
        return <AvoidedEnergyView />;
      case 'environmental-impact':
        return <EnvironmentalImpactView />;
      case 'recommendations':
        return <RecommendationsView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewDashboardView />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#0C1517] text-slate-100 overflow-hidden select-none font-sans">
      
      {/* 1. Native Desktop Window Header Bar */}
      <DesktopTitleBar />

      {/* 2. Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Fixed Enterprise Sidebar */}
        <DesktopSidebar />

        {/* Dynamic Module Content Viewport */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-[#091012]/60">
          <div className="max-w-7xl mx-auto w-full">
            {renderActiveModule()}
          </div>
        </main>
      </div>

      {/* 3. Native Desktop Status Bar */}
      <DesktopStatusBar />

      {/* 4. Event Investigation Modal */}
      <GhostEventDetailModal
        ghost={selectedGhost}
        onClose={() => setSelectedGhost(null)}
      />

      {/* 5. Corporate Toast Alerts */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <GhostDataProvider>
        <DesktopAppContent />
      </GhostDataProvider>
    </AuthProvider>
  );
}
