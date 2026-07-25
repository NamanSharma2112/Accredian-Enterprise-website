'use client';

import React from 'react';
import { Target, Cpu, UserCheck, TrendingUp, Layers, Award } from 'lucide-react';

const edgeFeatures = [
  {
    icon: Target,
    title: 'Tailored Corporate Curriculums',
    description: 'Bespoke learning tracks customized to match your organization’s tech stack, framework versions, and business goals.',
  },
  {
    icon: Cpu,
    title: 'Live Hands-On AI Labs',
    description: 'Sandboxed cloud environments for immediate practical application in LLMs, RAG architectures, and data engineering.',
  },
  {
    icon: UserCheck,
    title: 'Practitioner Mentorship',
    description: 'Direct guidance from elite industry practitioners working at top technology companies and research institutions.',
  },
  {
    icon: TrendingUp,
    title: 'Real-Time ROI Dashboards',
    description: 'Track team skill development, assessment metrics, and completion milestones live on executive dashboards.',
  },
  {
    icon: Layers,
    title: 'Flexible Modular Schedule',
    description: 'Designed around working professionals with weekend intensive sessions and self-paced micro-learning modules.',
  },
  {
    icon: Award,
    title: 'Verified Enterprise Accreditation',
    description: 'Accredited certificates of completion to validate mastery in cutting-edge AI and Data disciplines.',
  },
];

export default function AccredianEdge() {
  return (
    <section id="edge" className="py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100/60 px-3.5 py-1 rounded-full border border-blue-200/60">
            The Accredian Edge
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Why Top Companies Choose Us Over Generic Courses
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Purpose-built upskilling infrastructure created specifically for complex corporate needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {edgeFeatures.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={idx}
                className="group p-8 rounded-3xl bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-xl transition-all duration-300 space-y-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center transition-colors duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
