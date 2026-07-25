'use client';

import React from 'react';

const enterpriseClients = [
  { name: 'TechCorp Global', sector: 'Software & Cloud' },
  { name: 'FinData Systems', sector: 'Fintech & Banking' },
  { name: 'Nexus AI Solutions', sector: 'Artificial Intelligence' },
  { name: 'Apex Analytics', sector: 'Healthcare Data' },
  { name: 'OmniCloud Inc', sector: 'Infrastructure' },
  { name: 'Vanguard Digital', sector: 'Retail & E-commerce' },
];

export default function ClientsSection() {
  return (
    <section id="clients" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Our Enterprise Network
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Partnering with Industry Leaders
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From Fortune 500 enterprises to high-growth unicorns, leaders trust Accredian to upskill their workforce.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {enterpriseClients.map((client, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-blue-200 hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center group cursor-default"
            >
              <span className="text-slate-900 font-extrabold text-base tracking-tight group-hover:text-blue-600 transition-colors">
                {client.name}
              </span>
              <span className="mt-1 text-[11px] text-slate-500 font-medium">
                {client.sector}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
