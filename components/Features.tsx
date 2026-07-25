'use client';

import React from 'react';
import { Target, Cpu, TrendingUp, UserCheck, Layers, Award } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Customized Learning Paths',
    description: 'Tailored curriculums built specifically for your enterprise technology stack, business goals, and employee skill levels.',
  },
  {
    icon: Cpu,
    title: 'Hands-on AI & Tech Labs',
    description: 'Learn by doing. Real-world industry projects and live sandboxed cloud environments for instant practical execution.',
  },
  {
    icon: UserCheck,
    title: 'World-Class Instructors',
    description: 'Instructors and mentors from top Fortune 500 tech companies and premier global research institutes.',
  },
  {
    icon: TrendingUp,
    title: 'Measurable Skill Analytics',
    description: 'Comprehensive enterprise dashboards to track employee progress, assessment scores, and business ROI in real-time.',
  },
  {
    icon: Layers,
    title: 'Flexible Learning Modes',
    description: 'Live interactive weekend bootcamps, self-paced micro-learning modules, and dedicated corporate cohort options.',
  },
  {
    icon: Award,
    title: 'Industry Recognized Credentials',
    description: 'Empower your workforce with accredited certifications that demonstrate verified mastery in Data & AI.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs font-semibold text-blue-600 uppercase tracking-widest">
            Why Accredian Enterprise
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Designed for Modern Enterprises Seeking High Impact
          </p>
          <p className="text-slate-600 text-base sm:text-lg">
            Everything your organization needs to upskill software teams, product leaders, and business analysts at scale.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={idx}
                className="group p-8 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100/60 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
