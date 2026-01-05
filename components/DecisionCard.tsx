
import React, { useState } from 'react';
import { Decision, TimePressure, OutcomeRating } from '../types';
import { AnalysisResultCard } from './AnalysisResultCard';
import { ThumbsUpIcon, ThumbsDownIcon, MehIcon } from './Icons';

interface DecisionCardProps {
  decision: Decision;
  onUpdate: (decision: Decision) => void;
  onDelete: (decisionId: string) => void;
}

const OutcomeButton: React.FC<{
    onClick: () => void;
    isActive: boolean;
    activeColor: string;
    children: React.ReactNode;
}> = ({ onClick, isActive, activeColor, children }) => (
    <button
        onClick={onClick}
        className={`p-2 rounded-full transition-all duration-200 ${isActive ? `${activeColor} text-white shadow-lg` : 'bg-slate-700/50 hover:bg-slate-700 text-slate-400'}`}
        aria-pressed={isActive}
    >
        {children}
    </button>
);


export const DecisionCard: React.FC<DecisionCardProps> = ({ decision, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDecision, setEditedDecision] = useState(decision);

  const handleSave = () => {
    onUpdate(editedDecision);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditedDecision(decision);
    setIsEditing(false);
  };
  
  const handleInputChange = (field: string, value: string) => {
    setEditedDecision(prev => ({
      ...prev,
      context: { ...prev.context, [field]: value }
    }));
  };

  const handleOutcomeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedDecision(prev => ({ ...prev, outcome: e.target.value }));
  };

  const handleRatingChange = (rating: OutcomeRating | null) => {
    setEditedDecision(prev => ({
        ...prev,
        outcomeRating: prev.outcomeRating === rating ? null : rating, // Toggle behavior
    }));
  };

  const timePressureOptions: TimePressure[] = ['Low', 'Medium', 'High'];

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-lg transition-all duration-300 hover:border-violet-600/50">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs text-slate-400">
              Decision Logged: {new Date(decision.date).toLocaleString()}
            </p>
          </div>
           <div className="flex space-x-2">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs text-slate-400 hover:text-violet-300"
              >
                Edit
              </button>
            )}
            <button
              onClick={() => onDelete(decision.id)}
              className="text-xs text-red-400 hover:text-red-300"
            >
              Delete
            </button>
          </div>
        </div>
        
        <AnalysisResultCard result={decision.analysis} isCompact={true} />

        <div className="mt-4 pt-4 border-t border-slate-700">
            <h4 className="font-semibold text-slate-300 mb-2">Context</h4>
            {isEditing ? (
                 <div className="space-y-3 text-sm">
                    <div>
                        <label className="block text-slate-400 mb-1">Time Pressure</label>
                        <select
                            value={editedDecision.context.timePressure}
                            onChange={(e) => handleInputChange('timePressure', e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 rounded p-1.5"
                        >
                            {timePressureOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-slate-400 mb-1">Emotional State</label>
                        <input 
                            type="text"
                            value={editedDecision.context.emotionalState}
                            onChange={(e) => handleInputChange('emotionalState', e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 rounded p-1.5"
                        />
                    </div>
                    <div>
                        <label className="block text-slate-400 mb-1">Constraints</label>
                        <input 
                            type="text"
                            value={editedDecision.context.constraints}
                            onChange={(e) => handleInputChange('constraints', e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 rounded p-1.5"
                        />
                    </div>
                 </div>
            ) : (
                <dl className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-2 text-sm">
                    <div><dt className="text-slate-400">Time Pressure</dt><dd className="text-slate-200">{decision.context.timePressure}</dd></div>
                    <div><dt className="text-slate-400">Emotional State</dt><dd className="text-slate-200">{decision.context.emotionalState}</dd></div>
                    <div><dt className="text-slate-400">Constraints</dt><dd className="text-slate-200">{decision.context.constraints}</dd></div>
                </dl>
            )}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-700">
            <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-slate-300">Outcome</h4>
                {isEditing && (
                     <div className="flex space-x-2">
                        <OutcomeButton onClick={() => handleRatingChange('helpful')} isActive={editedDecision.outcomeRating === 'helpful'} activeColor="bg-green-500">
                            <ThumbsUpIcon className="w-4 h-4" />
                        </OutcomeButton>
                         <OutcomeButton onClick={() => handleRatingChange('neutral')} isActive={editedDecision.outcomeRating === 'neutral'} activeColor="bg-amber-500">
                            <MehIcon className="w-4 h-4" />
                        </OutcomeButton>
                         <OutcomeButton onClick={() => handleRatingChange('hurt')} isActive={editedDecision.outcomeRating === 'hurt'} activeColor="bg-rose-500">
                            <ThumbsDownIcon className="w-4 h-4" />
                        </OutcomeButton>
                     </div>
                )}
            </div>
            {isEditing ? (
                 <textarea
                    value={editedDecision.outcome ?? ''}
                    onChange={handleOutcomeChange}
                    placeholder="What eventually happened? Was this the right call?"
                    className="w-full h-24 bg-slate-700 border border-slate-600 rounded-lg p-2 text-slate-300 text-sm"
                />
            ) : (
                <>
                    <p className={`text-sm ${decision.outcome ? 'text-slate-300' : 'text-slate-500 italic'}`}>
                        {decision.outcome || "No outcome logged yet."}
                    </p>
                    {decision.outcomeRating && (
                        <div className="mt-2 text-xs font-semibold flex items-center">
                            <span className="text-slate-400 mr-2">Rating:</span>
                            <span className={`capitalize px-2 py-0.5 rounded
                                ${decision.outcomeRating === 'helpful' ? 'bg-green-500/20 text-green-300' : ''}
                                ${decision.outcomeRating === 'neutral' ? 'bg-amber-500/20 text-amber-300' : ''}
                                ${decision.outcomeRating === 'hurt' ? 'bg-rose-500/20 text-rose-300' : ''}
                            `}>
                                {decision.outcomeRating}
                            </span>
                        </div>
                    )}
                </>
            )}
        </div>

        {isEditing && (
            <div className="mt-4 pt-4 border-t border-slate-700 flex justify-end space-x-3">
                <button onClick={handleCancel} className="text-sm bg-slate-600 hover:bg-slate-500 text-white font-medium py-1.5 px-4 rounded-md">Cancel</button>
                <button onClick={handleSave} className="text-sm bg-violet-600 hover:bg-violet-500 text-white font-medium py-1.5 px-4 rounded-md">Save</button>
            </div>
        )}
      </div>
    </div>
  );
};
