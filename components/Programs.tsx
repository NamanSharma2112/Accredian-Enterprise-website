'use client';

import React from 'react';
import { Sparkles, Brain, Database, Layout, ArrowUpRight } from 'lucide-react';

interface ProgramsProps {
  onOpenForm: () => void;
}

const programsData = [
  {
    category: 'Generative AI & LLMs',
    icon: Brain,
    badge: 'Popular',
    title: 'Enterprise AI & Machine Learning Specialization',
    description: 'Empower engineers to build custom RAG pipelines, fine-tune open-source models, and integrate generative AI into existing software applications.',
    duration: '12 Weeks',
    format: 'Live Mentored Cohort',
    topics: ['LangChain & LlamaIndex', 'Fine-tuning LLMs', 'Prompt Engineering', 'AI Ethics & Governance'],
    color: 'from-blue-600 to-indigo-600',
  },
  {
    category: 'Data Engineering & Analytics',
    icon: Database,
    badge: 'High Demand',
    title: 'Advanced Data Science & Business Intelligence',
    description: 'Transform raw data into actionable enterprise insights. Deep-dive into modern data stacks, predictive analytics, and enterprise data warehousing.',
    duration: '10 Weeks',
    format: 'Hybrid Learning',
    topics: ['Python & PySpark', 'Snowflake / Databricks', 'Predictive Modeling', 'PowerBI & Tableau'],
    color: 'from-indigo-600 to-purple-600',
  },
  {
    category: 'Product & Leadership',
    icon: Layout,
    badge: 'Executive',
    title: 'AI-First Product Leadership Track',
    description: 'Train product managers and leaders to conceptualize, validate, and launch AI-powered digital products with measurable business impact.',
    duration: '8 Weeks',
    format: 'Executive Workshops',
    topics: ['AI Product Strategy', 'User-Centric AI UX', 'ROI & Cost Modeling', 'Agile AI Delivery'],
    color: 'from-blue-700 to-cyan-600',
  },
];

export default function Programs({ onOpenForm }: ProgramsProps) {
  return (
    <section id="programs" className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Structured Learning Tracks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Curated Programs for Every Department
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Choose from specialized learning paths or request a completely tailored curriculum for your company.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programsData.map((prog, idx) => {
            const IconComponent = prog.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-200 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      <IconComponent className="w-4 h-4 text-blue-600" />
                      <span>{prog.category}</span>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                      {prog.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                    {prog.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {prog.description}
                  </p>

                  {/* Key Topics Covered */}
                  <div className="space-y-2 mb-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Modules:</p>
                    <div className="flex flex-wrap gap-2">
                      {prog.topics.map((topic, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-lg"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Info */}
                <div className="pt-6 border-t border-slate-100 space-y-4">
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>Duration: <strong className="text-slate-800">{prog.duration}</strong></span>
                    <span>Format: <strong className="text-slate-800">{prog.format}</strong></span>
                  </div>

                  <button
                    onClick={onOpenForm}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white transition-all duration-200"
                  >
                    <span>Download Brochure & Syllabus</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
