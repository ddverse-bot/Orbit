
import React from 'react';
import { AllocationMix } from '../types';

interface DonutChartProps {
    allocation: AllocationMix;
    total: number;
}

const DonutSegment: React.FC<{
    radius: number;
    strokeWidth: number;
    color: string;
    percentage: number;
    offset: number;
}> = ({ radius, strokeWidth, color, percentage, offset }) => {
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = `${circumference} ${circumference}`;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <circle
            cx="50%"
            cy="50%"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 50 50) rotate(${offset * 3.6} 50 50)`}
            strokeLinecap="round"
        />
    );
};

export const DonutChart: React.FC<DonutChartProps> = ({ allocation, total }) => {
    if (total === 0) {
        return (
            <div className="flex items-center justify-center h-48">
                <p className="text-slate-500">No data to display.</p>
            </div>
        );
    }
    
    const buildPercent = (allocation.build / total) * 100;
    const deferPercent = (allocation.defer / total) * 100;
    const ignorePercent = (allocation.ignore / total) * 100;

    const legendItems = [
        { label: 'Build', color: 'bg-green-400', value: allocation.build },
        { label: 'Defer', color: 'bg-yellow-400', value: allocation.defer },
        { label: 'Ignore', color: 'bg-red-400', value: allocation.ignore },
    ];

    return (
        <div>
            <div className="relative w-48 h-48 mx-auto">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Background track */}
                    <circle cx="50" cy="50" r="42" fill="transparent" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="16" />

                    <DonutSegment radius={42} strokeWidth={16} color="#4ade80" percentage={buildPercent} offset={0} />
                    <DonutSegment radius={42} strokeWidth={16} color="#facc15" percentage={deferPercent} offset={buildPercent} />
                    <DonutSegment radius={42} strokeWidth={16} color="#f87171" percentage={ignorePercent} offset={buildPercent + deferPercent} />
                </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold text-white">{total}</span>
                    <span className="text-xs text-slate-400">Decisions</span>
                </div>
            </div>
            <div className="mt-6 flex justify-center space-x-4 text-xs">
                {legendItems.map(item => (
                    <div key={item.label} className="flex items-center">
                        <span className={`w-2.5 h-2.5 rounded-full mr-1.5 ${item.color}`}></span>
                        <span className="text-slate-300">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
