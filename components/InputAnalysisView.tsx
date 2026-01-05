
import React, { useState } from 'react';
import { analyzeFounderInput } from '../services/geminiService';
import { ProblemAnalysis } from '../types';
import { CheckIcon, XIcon } from './Icons';
import { AnalysisResultCard } from './AnalysisResultCard';

interface InputAnalysisViewProps {
  onAnalysisComplete: (analysisResults: ProblemAnalysis[]) => void;
}

export const InputAnalysisView: React.FC<InputAnalysisViewProps> = ({ onAnalysisComplete }) => {
  const [rawInput, setRawInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<ProblemAnalysis[] | null>(null);

  const handleAnalyze = async () => {
    if (!rawInput.trim()) {
      setError('Please enter some text to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResults(null);

    try {
      const results = await analyzeFounderInput(rawInput);
      setAnalysisResults(results);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleConfirmAndLog = () => {
    if (analysisResults) {
      onAnalysisComplete(analysisResults);
      // Reset state for next analysis
      setRawInput('');
      setAnalysisResults(null);
    }
  };
  
  const handleDiscard = () => {
    setAnalysisResults(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
        <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-white">New Decision</h1>
            <p className="text-slate-400 mt-1">Paste your raw notes and let Orbit find the signal in the noise.</p>
        </div>
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-2xl shadow-slate-950/50">
        <textarea
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          placeholder="e.g., 'Users are complaining about the slow dashboard. I'm worried about churn. We need to refactor the backend, but that will take weeks. Maybe we should just add a loading spinner? Also, Sarah from marketing wants a new landing page...'"
          className="w-full h-48 bg-slate-900 border border-slate-600 rounded-lg p-4 text-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors placeholder:text-slate-500"
          disabled={isLoading}
        />
        <div className="mt-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-red-400 text-sm h-5">{error}</div>
            <button
                onClick={handleAnalyze}
                disabled={isLoading || !rawInput.trim()}
                className="w-full sm:w-auto flex items-center justify-center bg-violet-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-violet-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-lg shadow-violet-900/50"
            >
                {isLoading ? (
                    <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                        <span>Analyzing...</span>
                    </div>
                ) : (
                    <span>Force Clarity</span>
                )}
            </button>
        </div>
      </div>

      {analysisResults && (
        <div className="mt-12">
            <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white">Analysis Complete</h3>
                <p className="text-slate-400">Here are the underlying problems Orbit identified.</p>
            </div>
            <div className="space-y-4">
                {analysisResults.map((result, index) => (
                    <AnalysisResultCard key={index} result={result} />
                ))}
            </div>
            <div className="mt-8 border-t border-slate-700 pt-6">
                <p className="text-center text-slate-400 mb-4 font-medium">Does this analysis seem correct?</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      onClick={handleDiscard}
                      className="flex items-center justify-center space-x-2 bg-slate-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-slate-500 transition-all duration-200"
                    >
                        <XIcon className="w-5 h-5" />
                        <span>Incorrect, Try Again</span>
                    </button>
                    <button
                      onClick={handleConfirmAndLog}
                      className="flex items-center justify-center space-x-2 bg-green-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-green-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-green-900/50"
                    >
                        <CheckIcon className="w-5 h-5" />
                        <span>Correct, Log Decisions</span>
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
