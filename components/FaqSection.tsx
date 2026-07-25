'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How is Accredian Enterprise customized for our tech stack?',
    answer: 'Before launching any cohort, our learning architects conduct a skill discovery session with your engineering leads. We align capstone projects and curriculum modules directly with your internal tech stack (e.g. AWS, Azure, Databricks, PyTorch, LangChain).',
  },
  {
    question: 'What is the format of the training programs?',
    answer: 'Programs offer flexible formats including live weekend interactive sessions, self-paced micro-modules, and intensive weekday bootcamps. All sessions are recorded and accompanied by 24/7 technical mentor support.',
  },
  {
    question: 'How does the CAT (Competency Assessment Track) work?',
    answer: 'CAT provides pre-training skill diagnostics to evaluate employee baselines, followed by post-cohort benchmark tests. Executive dashboards give HR and leadership real-time visibility into skill progression and readiness scores.',
  },
  {
    question: 'Can we request customized cohort sizes?',
    answer: 'Yes! We support cohorts ranging from small executive squads of 10 professionals up to enterprise-wide initiatives upskilling 500+ engineers across multiple global regions.',
  },
  {
    question: 'What certifications do employees receive upon completion?',
    answer: 'Participants who complete project milestones and pass the CAT final evaluation receive accredited digital certificates of completion, verifiable on LinkedIn and corporate credential platforms.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100/60 px-3.5 py-1 rounded-full border border-blue-200/60">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Got Questions? We’ve Got Answers
          </h2>
          <p className="text-slate-600 text-base">
            Everything you need to know about Accredian Enterprise corporate upskilling.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const faqId = `faq-answer-${idx}`;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-all duration-200 shadow-2xs"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  aria-controls={faqId}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 hover:bg-slate-50/80 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <span className="text-base sm:text-lg font-bold text-slate-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-blue-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={faqId}
                    className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
