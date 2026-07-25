'use client';

import React from 'react';
import { Search, Compass, Rocket, Award } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Needs Assessment & Audit',
    description: 'We evaluate your organization’s current skill baseline, technology stack goals, and business objectives using our CAT assessment framework.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'Custom Curriculum Design',
    description: 'Our enterprise learning architects craft tailored learning tracks, hands-on project labs, and schedule milestones aligned with your team.',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Live Mentored Execution',
    description: 'Instructors from leading tech firms lead live interactive weekend cohorts, backed by 1-on-1 mentorship and 24/7 lab support.',
  },
  {
    step: '04',
    icon: Award,
    title: 'Evaluation & Certification',
    description: 'Measure skill gain with post-cohort assessments, issue accredited certifications, and track ongoing team ROI via executive dashboards.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100">
            End-to-End Execution
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            How Accredian Enterprise Works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            A seamless 4-step process to transform your engineering and data teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300 space-y-5 relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-blue-600/30 font-mono">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-blue-600 flex items-center justify-center">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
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
