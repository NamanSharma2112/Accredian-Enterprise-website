'use client';

import React from 'react';
import { Star, Building2, Quote, CheckCircle } from 'lucide-react';

const clientLogos = [
  'TechCorp Global', 'FinData Systems', 'Nexus AI Solutions', 
  'Apex Analytics', 'OmniCloud Inc', 'Vanguard Digital'
];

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

export default function ImpactStats() {
  return (
    <section id="impact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Trusted Logos Strip */}
        <div className="text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Trusted by Engineering & Data Leaders Across Top Enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-70">
            {clientLogos.map((logo, idx) => (
              <span
                key={idx}
                className="text-slate-800 font-extrabold text-lg sm:text-xl tracking-tight grayscale hover:grayscale-0 hover:text-blue-600 transition-all cursor-default"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div id="testimonials" className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Real Impact, Measured in Results
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Hear directly from technology executives who transformed their team capabilities with Accredian.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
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

                <div className="pt-6 mt-6 border-t border-slate-200/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{t.author}</p>
                      <p className="text-xs text-slate-500">{t.role}, <span className="text-blue-600 font-semibold">{t.company}</span></p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{t.metrics}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
