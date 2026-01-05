
import React from 'react';
import { Decision } from '../types';
import { DecisionCard } from './DecisionCard';
import { HistoryIcon } from './Icons';

interface DecisionLogViewProps {
  decisions: Decision[];
  onUpdateDecision: (decision: Decision) => void;
  onDeleteDecision: (decisionId: string) => void;
}

export const DecisionLogView: React.FC<DecisionLogViewProps> = ({ decisions, onUpdateDecision, onDeleteDecision }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white">Decision Memory</h1>
        <p className="text-slate-400 mt-1">Review your past decisions, context, and outcomes.</p>
      </div>

      {decisions.length > 0 ? (
        <div className="space-y-6">
          {decisions.map((decision) => (
            <DecisionCard 
              key={decision.id} 
              decision={decision} 
              onUpdate={onUpdateDecision}
              onDelete={onDeleteDecision}
            />
          ))}
        </div>
      ) : (
        <div className="text-center bg-slate-800/50 border border-dashed border-slate-600 rounded-xl py-12 px-6">
          <HistoryIcon className="w-12 h-12 mx-auto text-slate-600 mb-4" />
          <p className="text-slate-400 font-semibold">Your decision log is empty.</p>
          <p className="text-slate-500 text-sm mt-2">Use the "New Decision" tab to analyze your inputs and log your first decision.</p>
        </div>
      )}
    </div>
  );
};
