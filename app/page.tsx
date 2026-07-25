'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsSection from '@/components/StatsSection';
import ClientsSection from '@/components/ClientsSection';
import AccredianEdge from '@/components/AccredianEdge';
import CatSection from '@/components/CatSection';
import HowItWorks from '@/components/HowItWorks';
import FaqSection from '@/components/FaqSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import LeadForm from '@/components/LeadForm';
import Footer from '@/components/Footer';

export default function Home() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  const handleOpenForm = () => setIsLeadFormOpen(true);
  const handleCloseForm = () => setIsLeadFormOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-blue-600 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar onOpenForm={handleOpenForm} />

      {/* Main Landing Sections */}
      <main className="flex-grow">
        <Hero onOpenForm={handleOpenForm} />
        <StatsSection />
        <ClientsSection />
        <AccredianEdge />
        <CatSection onOpenForm={handleOpenForm} />
        <HowItWorks />
        <FaqSection />
        <TestimonialsSection />
      </main>

      {/* Footer */}
      <Footer onOpenForm={handleOpenForm} />

      {/* Lead Capture Modal Form */}
      <LeadForm isOpen={isLeadFormOpen} onClose={handleCloseForm} />
    </div>
  );
}
