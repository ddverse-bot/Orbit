
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Decision, Recommendation, DecisionTwinInsightsData, LogicAuditItem, ImpactLevel, AllocationMix, BiasStrength, Trend, OutcomeRating } from '../types';
import { generateDecisionTwinInsights } from '../services/geminiService';
import { DonutChart } from './DonutChart';
import { BrainCircuitIcon, AnxietyIcon, WarningIcon, DecisionTipIcon, ArrowUpIcon, ArrowDownIcon, MinusIcon } from './Icons';

const iconMap: { [key: string]: React.ReactNode } = {
    anxiety: <AnxietyIcon className="w-6 h-6 text-rose-400" />,
    priority: <BrainCircuitIcon className="w-6 h-6 text-sky-400" />,
    perfectionism: <WarningIcon className="w-6 h-6 text-amber-400" />,
    fatigue: <WarningIcon className="w-6 h-6 text-amber-400" />,
    default: <BrainCircuitIcon className="w-6 h-6 text-sky-400" />,
};

const impactStyles: { [key in ImpactLevel]: string } = {
    High: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    Medium: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    Low: 'bg-sky-500/20 text-sky-300 border border-sky-500/30',
};

const biasStrengthStyles: { [key in BiasStrength]: string } = {
    Strong: 'bg-violet-500/20 text-violet-300',
    Moderate: 'bg-slate-500/20 text-slate-300',
    Weak: 'bg-slate-600/30 text-slate-400',
};

const TrendIndicator: React.FC<{ trend: Trend }> = ({ trend }) => {
    const icon = {
        increasing: <ArrowUpIcon className="w-3 h-3 text-rose-400" />,
        decreasing: <ArrowDownIcon className="w-3 h-3 text-green-400" />,
        stable: <MinusIcon className="w-3 h-3 text-slate-400" />,
    }[trend];
    return <span className="flex items-center space-x-1 capitalize">{icon} <span>{trend}</span></span>;
};


const AuditCard: React.FC<{ item: LogicAuditItem }> = ({ item }) => (
    <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-5 flex flex-col">
        <div className="flex justify-between items-start mb-3">
            <div className="flex items-center justify-center w-10 h-10 bg-slate-900 border border-slate-700 rounded-lg">
                {iconMap[item.icon] || iconMap.default}
            </div>
            <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${impactStyles[item.impact]}`}>{item.impact} Impact</span>
        </div>
        <h4 className="font-bold text-white text-md">{item.title}</h4>
        <p className="mt-1 text-slate-400 text-sm flex-grow">{item.description}</p>
        <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between items-center text-xs">
            <span className={`px-2 py-0.5 font-semibold rounded ${biasStrengthStyles[item.biasStrength]}`}>{item.biasStrength}</span>
            <TrendIndicator trend={item.trend} />
        </div>
    </div>
);

const OutcomeAnalysis: React.FC<{ decisions: Decision[] }> = ({ decisions }) => {
    const stats = useMemo(() => {
        const ratedDecisions = decisions.filter(d => d.outcomeRating);
        if (ratedDecisions.length === 0) return null;

        const buildRatings: { [key in OutcomeRating]: number } = { helpful: 0, neutral: 0, hurt: 0 };
        let buildCount = 0;
        
        ratedDecisions.forEach(d => {
            if (d.analysis.recommendation === Recommendation.BUILD) {
                buildCount++;
                if (d.outcomeRating) buildRatings[d.outcomeRating]++;
            }
        });

        if (buildCount === 0) return { text: "No 'BUILD' decisions have been rated yet." };
        
        const helpfulPercent = Math.round((buildRatings.helpful / buildCount) * 100);
        return { text: `'BUILD' decisions are rated 'helpful' ${helpfulPercent}% of the time.` };
    }, [decisions]);

    return (
        <div>
            <h2 className="text-sm font-bold uppercase text-slate-400 tracking-widest mb-4">Outcome Feedback Loop</h2>
            <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-6 text-center">
                {stats ? (
                    <p className="text-slate-300 font-medium">{stats.text}</p>
                ) : (
                    <p className="text-slate-500 text-sm">Rate outcomes in your Decision Memory to unlock this analysis.</p>
                )}
            </div>
        </div>
    );
};


export const DecisionTwinView: React.FC<{ decisions: Decision[] }> = ({ decisions }) => {
    const [insights, setInsights] = useState<DecisionTwinInsightsData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const allocation = useMemo<AllocationMix>(() => {
        const mix = { build: 0, defer: 0, ignore: 0 };
        decisions.forEach(d => {
            switch (d.analysis.recommendation) {
                case Recommendation.BUILD:
                    mix.build++;
                    break;
                case Recommendation.DEFER:
                    mix.defer++;
                    break;
                case Recommendation.IGNORE:
                    mix.ignore++;
                    break;
            }
        });
        return mix;
    }, [decisions]);

    const fetchInsights = useCallback(async () => {
        if (decisions.length < 10) {
            setInsights(null);
            return;
        };
        setIsLoading(true);
        setError(null);
        try {
            const result = await generateDecisionTwinInsights(decisions);
            setInsights(result);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load insights.');
        } finally {
            setIsLoading(false);
        }
    }, [decisions]);

    useEffect(() => {
        fetchInsights();
    }, [fetchInsights]);

    if (decisions.length < 10) {
        return (
            <div>
                <h1 className="text-3xl font-extrabold text-white">Your Decision Twin</h1>
                <p className="text-slate-400 mt-1">Mirroring your patterns to predict and challenge your next move.</p>
                 <div className="mt-8 text-center bg-slate-800/50 border border-dashed border-slate-600 rounded-xl py-12 px-6">
                    <BrainCircuitIcon className="w-12 h-12 mx-auto text-slate-600 mb-4" />
                    <p className="text-slate-400 font-semibold">Unlock Your Decision Twin</p>
                    <p className="text-slate-500 text-sm mt-2">Log at least <span className="font-bold text-slate-300">10 decisions</span> to activate your personalized AI insights.</p>
                </div>
            </div>
        );
    }
    
    return (
        <div>
            <h1 className="text-3xl font-extrabold text-white">Your Decision Twin</h1>
            <p className="text-slate-400 mt-1">Mirroring your patterns to predict and challenge your next move.</p>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                    {insights?.twinDisagreement && (
                         <div className="bg-slate-800 border border-yellow-500/30 rounded-xl p-5 shadow-lg">
                            <h3 className="flex items-center text-yellow-300 font-bold text-md mb-2">
                                <WarningIcon className="w-5 h-5 mr-2" />
                                Your Twin Disagrees
                            </h3>
                            <p className="text-slate-300">{insights.twinDisagreement}</p>
                        </div>
                    )}
                    
                    <div>
                        <h2 className="text-sm font-bold uppercase text-slate-400 tracking-widest mb-4">AI Logic Audit</h2>
                        {isLoading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[...Array(4)].map((_, i) => <div key={i} className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-5 h-56 animate-pulse"></div>)}
                            </div>
                        ) : error ? (
                            <p className="text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-4">{error}</p>
                        ) : insights ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {insights.logicAudit.map((item, index) => <AuditCard key={index} item={item} />)}
                            </div>
                        ) : null}
                    </div>

                     <div>
                        <h2 className="text-sm font-bold uppercase text-slate-400 tracking-widest mb-4">Live Twin Intercept</h2>
                        <div className="bg-slate-800/50 border border-dashed border-slate-600 rounded-xl p-6">
                             <p className="text-lg font-semibold text-sky-300">"In situations with high time pressure, you usually choose BUILD."</p>
                             <p className="mt-2 text-slate-400">"Want to see what happens if you DEFER or run a small EXPERIMENT instead?"</p>
                             <p className="mt-4 text-xs text-slate-500 uppercase tracking-wider">Feature Preview</p>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-sm font-bold uppercase text-slate-400 tracking-widest mb-4">Allocation Mix</h2>
                        <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-6">
                           <DonutChart allocation={allocation} total={decisions.length} />
                        </div>
                    </div>

                    <OutcomeAnalysis decisions={decisions} />
                    
                    {insights?.consistentlyAvoidedPaths && (
                        <div>
                           <h2 className="text-sm font-bold uppercase text-slate-400 tracking-widest mb-4">What You're Not Doing</h2>
                           <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-6 space-y-3">
                                {insights.consistentlyAvoidedPaths.map((path, i) => (
                                    <p key={i} className="text-slate-300 text-sm before:content-['•'] before:mr-2 before:text-slate-500">{path}</p>
                                ))}
                           </div>
                        </div>
                    )}

                    {insights?.decisionTip && (
                         <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl p-6 text-white shadow-lg shadow-violet-900/40">
                            <h4 className="flex items-center text-md font-bold mb-2">
                                <DecisionTipIcon className="w-5 h-5 mr-2" />
                                Decision Tip
                            </h4>
                            <p className="text-sm text-violet-100">{insights.decisionTip}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
