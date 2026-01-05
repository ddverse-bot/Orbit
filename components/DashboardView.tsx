
import React, { useMemo } from 'react';
import { Decision, AppView, Confidence, Recommendation } from '../types';
import { BarChartIcon, LayersIcon, ShieldIcon, TargetIcon, NewDecisionIcon } from './Icons';
import { AnalysisResultCard } from './AnalysisResultCard';

interface DashboardViewProps {
  decisions: Decision[];
  analysesRun: number;
  setCurrentView: (view: AppView) => void;
}

const StatCard: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string | number;
    iconColor: string;
}> = ({ icon, label, value, iconColor }) => (
    <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-5">
        <div className={`flex items-center justify-center w-10 h-10 bg-slate-900 border border-slate-700 rounded-lg mb-4 ${iconColor}`}>
            {icon}
        </div>
        <p className="text-3xl font-extrabold text-white">{value}</p>
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">{label}</p>
    </div>
);

export const DashboardView: React.FC<DashboardViewProps> = ({ decisions, analysesRun, setCurrentView }) => {
  const stats = useMemo(() => {
    const itemsProcessed = decisions.length;
    const highPriorityCount = decisions.filter(d => d.analysis.priority === 1).length;
    
    const totalConfidence = decisions.reduce((acc, d) => {
        switch (d.analysis.confidence) {
            case Confidence.HIGH: return acc + 90;
            case Confidence.MEDIUM: return acc + 60;
            case Confidence.LOW: return acc + 30;
            default: return acc;
        }
    }, 0);
    const confidenceAvg = itemsProcessed > 0 ? Math.round(totalConfidence / itemsProcessed) : 0;
    
    const allocation = { build: 0, defer: 0, ignore: 0 };
    decisions.forEach(d => {
        switch (d.analysis.recommendation) {
            case Recommendation.BUILD: allocation.build++; break;
            case Recommendation.DEFER: allocation.defer++; break;
            case Recommendation.IGNORE: allocation.ignore++; break;
        }
    });

    return {
      itemsProcessed,
      highPriorityCount,
      confidenceAvg,
      allocation,
    };
  }, [decisions]);

  const recentDecisions = useMemo(() => {
    return decisions.slice(0, 5);
  }, [decisions]);

  return (
    <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-8">
            <div>
                <h1 className="text-3xl font-extrabold text-white">Executive Dashboard</h1>
                <p className="text-slate-400 mt-1">Decision surface synthesized from {stats.itemsProcessed} data points.</p>
            </div>
            <button
                onClick={() => setCurrentView('newDecision')}
                className="flex items-center space-x-2 bg-gradient-to-br from-violet-600 to-violet-500 text-white font-semibold py-2 px-4 rounded-lg shadow-lg shadow-violet-900/50 hover:opacity-90 transition-opacity"
            >
                <NewDecisionIcon className="w-5 h-5" />
                <span>New Decision</span>
            </button>
        </div>
        
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<BarChartIcon className="w-5 h-5" />} label="Analyses Run" value={analysesRun} iconColor="text-violet-400" />
            <StatCard icon={<LayersIcon className="w-5 h-5" />} label="Items Processed" value={stats.itemsProcessed} iconColor="text-violet-400" />
            <StatCard icon={<ShieldIcon className="w-5 h-5" />} label="High Priority" value={stats.highPriorityCount} iconColor="text-rose-400" />
            <StatCard icon={<TargetIcon className="w-5 h-5" />} label="Confidence Avg" value={`${stats.confidenceAvg}%`} iconColor="text-green-400" />
        </div>

        {/* Main Content */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-white">Recent Priority Queues</h2>
                    <button onClick={() => setCurrentView('decisionMemory')} className="text-sm font-semibold text-violet-400 hover:text-violet-300">View History</button>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-6 min-h-[200px]">
                    {recentDecisions.length > 0 ? (
                        <div className="space-y-4">
                            {recentDecisions.map(decision => (
                                <AnalysisResultCard key={decision.id} result={decision.analysis} isCompact />
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-slate-500 text-center">
                            <p>No data points. Input raw thoughts to generate your first queue.</p>
                        </div>
                    )}
                </div>
            </div>
            <div>
                 <h2 className="text-lg font-bold text-white mb-4">Action Distribution</h2>
                 <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-6 space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-400 font-medium">BUILD</span>
                        <span className="text-white font-semibold">{stats.allocation.build} ITEMS</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-400 font-medium">DEFER</span>
                        <span className="text-white font-semibold">{stats.allocation.defer} ITEMS</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-400 font-medium">IGNORE</span>
                        <span className="text-white font-semibold">{stats.allocation.ignore} ITEMS</span>
                    </div>
                 </div>
            </div>
        </div>
    </div>
  );
};
