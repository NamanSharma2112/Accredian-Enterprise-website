'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, FileCheck, Sparkles, Target, Zap } from 'lucide-react';

interface CatSectionProps {
  onOpenForm: () => void;
}

export default function CatSection({ onOpenForm }: CatSectionProps) {
  return (
    <section id="cat" className="py-24 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl border border-slate-800">
          {/* Background Decorative Element */}
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Flagship Enterprise Assessment Framework</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                CAT: Competency Assessment & <br className="hidden sm:inline" />
                <span className="text-blue-400">Career Advancement Track</span>
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Empower HR and Tech Leadership to accurately benchmark employee skill levels before and after training. CAT provides actionable talent diagnostics and automated career pathing for every engineer.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200">Pre-Cohort Skill Gap Audit</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200">Automated Technical Code Reviews</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200">Personalized Learning Roadmap</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200">Executive Talent Readiness Score</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={onOpenForm}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-bold text-sm text-slate-900 bg-white hover:bg-blue-50 transition-all shadow-lg gap-2 group"
                >
                  <span>Request CAT Diagnostic Demo</span>
                  <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Diagnostic Mock Widget */}
            <div className="lg:col-span-5">
              <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-blue-400" />
                    <span className="text-sm font-bold text-white">CAT Assessment Scorecard</span>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                    Live Evaluation
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold text-slate-300 mb-1">
                      <span>Generative AI & LLM Architecture</span>
                      <span className="text-blue-400 font-bold">Advanced (92%)</span>
                    </div>
                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full w-[92%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold text-slate-300 mb-1">
                      <span>RAG & Vector Database Systems</span>
                      <span className="text-emerald-400 font-bold">Expert (96%)</span>
                    </div>
                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full w-[96%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold text-slate-300 mb-1">
                      <span>Data Pipeline Engineering</span>
                      <span className="text-indigo-400 font-bold">Intermediate (78%)</span>
                    </div>
                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full rounded-full w-[78%]" />
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-700/80 text-[11px] text-slate-400 flex justify-between items-center">
                  <span>Overall Readiness: <strong className="text-white">Enterprise Ready</strong></span>
                  <span className="text-blue-400 font-bold">Verified by CAT</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
