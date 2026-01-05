
import React, { useState, useCallback } from 'react';
import { Sidebar } from './Sidebar';
import { InputAnalysisView } from './InputAnalysisView';
import { DecisionLogView } from './DecisionLogView';
import { DecisionTwinView } from './DecisionTwinView';
import { DashboardView } from './DashboardView';
import { Decision, ProblemAnalysis, AppView } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface MainAppViewProps {
  onLogout: () => void;
}

export const MainAppView: React.FC<MainAppViewProps> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [decisions, setDecisions] = useLocalStorage<Decision[]>('orbit-decisions', []);
  const [analysesRun, setAnalysesRun] = useLocalStorage<number>('orbit-analyses-run', 0);

  const handleAnalysisComplete = useCallback((analysisResults: ProblemAnalysis[]) => {
    if (analysisResults.length > 0) {
      setAnalysesRun(prev => prev + 1);
    }
    const newDecisions: Decision[] = analysisResults.map(analysis => ({
      id: `dec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
      analysis,
      context: {
        timePressure: 'Medium',
        emotionalState: 'Neutral',
        constraints: 'N/A',
      },
      outcome: null,
      outcomeRating: null,
    }));
    
    setDecisions(prevDecisions => [...newDecisions, ...prevDecisions]);
    setCurrentView('decisionMemory');
  }, [setDecisions, setAnalysesRun]);

  const updateDecision = (updatedDecision: Decision) => {
    setDecisions(prevDecisions => 
      prevDecisions.map(d => d.id === updatedDecision.id ? updatedDecision : d)
    );
  };

  const deleteDecision = (decisionId: string) => {
    setDecisions(prevDecisions => prevDecisions.filter(d => d.id !== decisionId));
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView decisions={decisions} analysesRun={analysesRun} setCurrentView={setCurrentView} />;
      case 'newDecision':
        return <InputAnalysisView onAnalysisComplete={handleAnalysisComplete} />;
      case 'decisionMemory':
        return <DecisionLogView decisions={decisions} onUpdateDecision={updateDecision} onDeleteDecision={deleteDecision} />;
      case 'decisionTwin':
        return <DecisionTwinView decisions={decisions} />;
      default:
        return <DashboardView decisions={decisions} analysesRun={analysesRun} setCurrentView={setCurrentView} />;
    }
  }

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} onLogout={onLogout} />
      <main className="flex-1 bg-slate-950 p-6 md:p-10 overflow-y-auto">
        {renderCurrentView()}
      </main>
    </div>
  );
};
