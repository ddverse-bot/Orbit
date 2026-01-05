
import React from 'react';

export const PricingPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
        Simple, Transparent Pricing
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-400">
        We're launching soon. Orbit will be free to use while in beta.
      </p>
      <div className="mt-12">
        <div className="border border-slate-700 bg-slate-800/50 rounded-xl p-10">
          <h2 className="text-3xl font-bold text-white">Coming Soon</h2>
          <p className="mt-2 text-slate-300">
            Get ready for a new era of decision-making.
          </p>
        </div>
      </div>
    </div>
  );
};
