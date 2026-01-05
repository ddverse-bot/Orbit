
import React from 'react';
import { AppView } from '../types';
import { OrbitIcon, DashboardIcon, NewDecisionIcon, HistoryIcon, DecisionTwinIcon } from './Icons';

interface SidebarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  onLogout: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-slate-700/50 text-white'
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <span className="mr-3">{icon}</span>
      {label}
    </button>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, onLogout }) => {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col p-4">
      <div className="flex items-center space-x-2.5 px-2 mb-8">
        <OrbitIcon className="w-7 h-7 text-violet-400" />
        <h1 className="text-xl font-bold text-white tracking-tight">Orbit</h1>
      </div>
      
      <nav className="flex-1 space-y-1.5">
        <NavItem
          icon={<DashboardIcon className="w-5 h-5" />}
          label="Dashboard"
          isActive={currentView === 'dashboard'}
          onClick={() => setCurrentView('dashboard')}
        />
        <NavItem
          icon={<NewDecisionIcon className="w-5 h-5" />}
          label="New Decision"
          isActive={currentView === 'newDecision'}
          onClick={() => setCurrentView('newDecision')}
        />
        <NavItem
          icon={<HistoryIcon className="w-5 h-5" />}
          label="Decision Memory"
          isActive={currentView === 'decisionMemory'}
          onClick={() => setCurrentView('decisionMemory')}
        />
         <NavItem
          icon={<DecisionTwinIcon className="w-5 h-5" />}
          label="Decision Twin"
          isActive={currentView === 'decisionTwin'}
          onClick={() => setCurrentView('decisionTwin')}
        />
      </nav>

      <div className="mt-auto">
         <div className="bg-slate-800/70 border border-slate-700 rounded-lg p-3 text-center mb-4">
            <p className="text-sm font-semibold text-white">Elite Plan</p>
            <p className="text-xs text-slate-400 mt-1">Your Decision Twin is currently training on {12} datasets.</p>
        </div>
        <button 
          onClick={onLogout}
          className="w-full text-center text-sm text-slate-400 font-medium hover:text-white transition-colors py-2 rounded-lg hover:bg-slate-800"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};
