
import React from 'react';
import { ProblemAnalysis, Recommendation } from '../types';

interface AnalysisResultCardProps {
  result: ProblemAnalysis;
  isCompact?: boolean;
}

const RecommendationBadge: React.FC<{ recommendation: Recommendation }> = ({ recommendation }) => {
  const baseClasses = 'px-2.5 py-0.5 text-xs font-semibold rounded-full';
  const styles = {
    [Recommendation.BUILD]: 'bg-green-500/20 text-green-300 border border-green-500/30',
    [Recommendation.DEFER]: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
    [Recommendation.IGNORE]: 'bg-red-500/20 text-red-300 border border-red-500/30',
  };
  return <span className={`${baseClasses} ${styles[recommendation]}`}>{recommendation}</span>;
};

export const AnalysisResultCard: React.FC<AnalysisResultCardProps> = ({ result, isCompact = false }) => {
  return (
    <div className={`bg-slate-900/50 p-4 rounded-lg border border-slate-700 ${isCompact ? '' : 'shadow-md'}`}>
      <blockquote className="border-l-4 border-slate-600 pl-4 mb-4 text-sm">
        <p className="text-slate-400 italic">"{result.sourceText}"</p>
      </blockquote>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <h4 className={`font-semibold ${isCompact ? 'text-base' : 'text-lg'} text-white`}>{result.problem}</h4>
        <RecommendationBadge recommendation={result.recommendation} />
      </div>
      <p className={`mt-2 text-slate-400 ${isCompact ? 'text-xs' : 'text-sm'}`}>{result.reasoning}</p>
      <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div>
          <span className="text-slate-500 font-medium block">Importance Rank</span>
          <span className="text-violet-300 font-bold text-xl mt-1 block">#{result.priority}</span>
        </div>
        <div>
          <span className="text-slate-500 font-medium block">Confidence</span>
          <span className="text-slate-200 font-bold mt-1 block">{result.confidence}</span>
        </div>
      </div>
    </div>
  );
};
