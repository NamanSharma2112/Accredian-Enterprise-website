'use client';

import React from 'react';
import { Mail, Phone, MapPin, ArrowRight, Globe, Share2 } from 'lucide-react';

interface FooterProps {
  onOpenForm: () => void;
}

export default function Footer({ onOpenForm }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300">
      
      {/* Pre-footer Call to Action Banner */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-blue-900/40 via-slate-900 to-indigo-900/40 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Upskill Your Enterprise Team?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Schedule a 1-on-1 strategy call with our enterprise learning experts to design a customized training blueprint.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenForm}
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 active:scale-[0.98] transition-all shadow-lg shadow-blue-600/30 gap-3 group"
            >
              <span>Schedule Strategy Consultation</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                accredian<span className="text-blue-500">.</span> Enterprise
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Accredian Enterprise is India's leading corporate learning platform for Generative AI, Data Science, and Executive Leadership.
            </p>
            <div className="flex items-center space-x-4 pt-2 text-slate-400">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800" aria-label="LinkedIn">
                <Globe className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800" aria-label="Twitter">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Programs */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Enterprise Tracks</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#programs" className="hover:text-white transition-colors">Generative AI & LLMs</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Data Engineering</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">AI Product Management</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Custom Corporate Bootcamps</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Solutions</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Team Upskilling</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Executive AI Workshops</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">Skill Gap Assessments</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Case Studies</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Contact Sales</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>enterprise@accredian.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>+91 (800) 123-4567</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>Gurugram, Haryana, India</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="pt-12 mt-12 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Accredian. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
            <a href="#" className="hover:text-slate-400">Security & Compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
