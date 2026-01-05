
import React from 'react';
import { Page } from '../types';
import { LightbulbIcon, HistoryIcon, BrainCircuitIcon, ArrowRightIcon } from './Icons';
import { AnimatedOrb } from './AnimatedOrb';

interface HomePageProps {
  navigateTo: (page: Page) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {

  const benefits = [
    {
      icon: <LightbulbIcon className="w-7 h-7 text-violet-400" />,
      title: "Find The Signal",
      description: "AI-powered analysis turns your messy notes and user feedback into a ranked list of prioritized action items."
    },
    {
      icon: <HistoryIcon className="w-7 h-7 text-violet-400" />,
      title: "Build Your Memory",
      description: "Never lose context again. Log every decision, the 'why' behind it, and the ultimate outcome to create an institutional memory."
    },
    {
      icon: <BrainCircuitIcon className="w-7 h-7 text-violet-400" />,
      title: "Know Yourself",
      description: "Your Decision Twin uncovers the hidden biases and patterns in your decision-making, helping you grow as a founder."
    }
  ];

  return (
    <div className="container mx-auto px-4">
      {/* Hero Section */}
      <div className="relative text-center py-16 sm:py-24 isolate">
        <div className="absolute inset-0 top-[-10rem] sm:top-[-20rem] z-[-1] overflow-hidden">
          <AnimatedOrb />
        </div>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
            The Founder's OS for <span className="text-violet-400">High-Stakes Decisions</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-400">
            Orbit cuts through the noise of feedback, biases, and pressure, helping you build with confidence. Stop debating, start deciding.
          </p>
          <div className="mt-8 flex justify-center items-center gap-4">
            <button
              onClick={() => navigateTo('signup')}
              className="group flex items-center justify-center space-x-2 bg-violet-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-violet-500 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-violet-900/50"
            >
              <span>Get Started for Free</span>
              <ArrowRightIcon className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigateTo('features')}
              className="font-semibold text-slate-300 hover:text-white transition-colors py-3 px-6"
            >
              How it works
            </button>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mt-12 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          {benefits.map(benefit => (
            <div key={benefit.title} className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-6 text-left">
              <div className="flex items-center justify-center w-12 h-12 bg-slate-800 border border-slate-700 rounded-lg mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-bold text-white">{benefit.title}</h3>
              <p className="mt-2 text-slate-400 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
