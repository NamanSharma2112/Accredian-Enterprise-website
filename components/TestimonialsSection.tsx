'use client';

import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';

const testimonials = [
  {
    quote: "Accredian's enterprise Generative AI program completely transformed how our engineering team builds software. We saw a 35% decrease in feature delivery time within 60 days.",
    author: "Rajesh Sharma",
    role: "VP of Engineering",
    company: "TechCorp Global",
    metrics: "250+ Engineers Upskilled",
  },
  {
    quote: "The customized curriculum was tailored directly to our internal data warehouse architecture. Hands-on labs made all the difference compared to traditional generic courses.",
    author: "Priya Venkatesh",
    role: "Head of Data & AI",
    company: "FinData Systems",
    metrics: "98% Satisfaction Score",
  },
  {
    quote: "Our product management leads gained immediate clarity on AI product frameworks. The ROI from this training initiative was evident in our very next product cycle.",
    author: "Ankit Mehta",
    role: "Chief Product Officer",
    company: "Vanguard Digital",
    metrics: "12 Product Teams Trained",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Loved by Tech Executives & Engineers
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Hear directly from technology executives who transformed their team capabilities with Accredian.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:bg-white transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-blue-200" />

                <p className="text-slate-700 text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/60 space-y-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}, <span className="text-blue-600 font-semibold">{t.company}</span></p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>{t.metrics}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
