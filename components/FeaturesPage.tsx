
import React from 'react';
import { LightbulbIcon, HistoryIcon, BrainCircuitIcon } from './Icons';

export const FeaturesPage: React.FC = () => {
  const features = [
    {
      icon: <LightbulbIcon className="w-8 h-8 text-violet-400" />,
      title: "Phase 1: Force Clarity",
      description: "Paste raw user feedback, notes, and concerns. Orbit analyzes the noise and outputs the real underlying problems, their severity, and a clear recommendation: build, defer, or ignore."
    },
    {
      icon: <HistoryIcon className="w-8 h-8 text-violet-400" />,
      title: "Phase 2: Create Decision Memory",
      description: "Orbit remembers every decision, the context behind it (time pressure, constraints), and the eventual outcome. Prevent repeated mistakes and build an institutional memory for your company."
    },
    {
      icon: <BrainCircuitIcon className="w-8 h-8 text-violet-400" />,
      title: "Phase 3: Develop Your Decision Twin",
      description: "Over time, Orbit learns your unique decision-making patterns. It identifies your biases, predicts potential pitfalls, and challenges your assumptions based on your own history, not generic advice."
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Stop Guessing. Start Deciding.</h1>
        <p className="mt-4 text-lg text-slate-400">Orbit is the first OS designed for a founder's most critical job: making high-stakes decisions under pressure with incomplete information.</p>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
         <div className="aspect-video bg-slate-800/50 border border-slate-700/80 rounded-xl overflow-hidden shadow-2xl shadow-slate-950/50">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1280&auto=format&fit=crop" 
              alt="An executive dashboard showing various data charts and graphs, representing Orbit's analytical capabilities." 
              className="w-full h-full object-cover object-center" 
            />
         </div>
      </div>

      <div className="mt-20 grid md:grid-cols-3 gap-12 text-center">
        {features.map(feature => (
          <div key={feature.title}>
            <div className="flex justify-center mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-white">{feature.title}</h3>
            <p className="mt-2 text-slate-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
