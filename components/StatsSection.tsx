'use client';

import React from 'react';
import { TrendingUp, Users, Building, Award, CheckCircle } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '50,000+',
    label: 'Professionals Trained',
    description: 'Across engineering, data science, and product management domains.',
  },
  {
    icon: Building,
    value: '100+',
    label: 'Enterprise Clients',
    description: 'Fortune 500 tech companies & fast-growing digital enterprises.',
  },
  {
    icon: TrendingUp,
    value: '94%',
    label: 'Program Completion Rate',
    description: 'Industry-leading retention and completion metrics.',
  },
  {
    icon: Award,
    value: '4.9 / 5',
    label: 'Learner Rating',
    description: 'Based on post-completion cohort feedback and evaluations.',
  },
];

export default function StatsSection() {
  return (
    <section id="stats" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle Background Radial Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400 bg-blue-950/80 px-3.5 py-1 rounded-full border border-blue-800/60">
            Impact in Numbers
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Proven Performance & Measurable Scale
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Delivering quantifiable business outcomes and skill acceleration for global enterprise leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-800/60 border border-slate-700/60 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300 space-y-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-4xl font-extrabold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    {stat.value}
                  </p>
                  <p className="text-sm font-bold text-slate-200">
                    {stat.label}
                  </p>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
