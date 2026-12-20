import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const BENEFITS = [
  'Book verified meeting rooms and desks exclusively at your assigned hub in seconds.',
  'Annual or monthly complimentary hour pools deducted automatically before billing.',
  'Immutable double-entry quota ledger tracking every grant, reservation, and refund.',
  'Team roles for Owners, Booking Managers, Staff, and Employees.',
  'Submit facilities helpdesk tickets and urgent emergency override requests.',
  'Download and review itemized corporate statements denominated in ₹ INR.'
];

export const ForCompaniesPage: React.FC = () => {
  const portalUrl = import.meta.env.VITE_PORTAL_URL || 'http://localhost:5174';

  return (
    <div className="pb-16">
      <PageHero
        titleTop="For Client"
        titleBottom="Companies"
        eyebrow="Enterprise Self-Service"
        imageUrl="https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Corporate team meeting"
        subtitle="Give your entire team self-service room booking with real-time allowance tracking, zero billing surprises, and transparent ledger visibility."
        rightSlot={
          <a
            href={`${portalUrl}/client/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] text-white dark:text-[#06140E] text-xs font-semibold transition-colors"
          >
            <span>Client Portal Login</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        }
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Reveal className="lg:col-span-7 rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-8 sm:p-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#091E15] dark:text-white mb-6">
            Built for hybrid teams
          </h2>
          <ul className="space-y-4">
            {BENEFITS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#3E594D] dark:text-[#BDD4C8]">
                <span className="w-6 h-6 rounded-full bg-[#008C4A] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5 rounded-[28px] bg-[#0A261B] text-white p-8 sm:p-10 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
              Quota Clarity
            </span>
            <h3 className="font-display text-3xl font-semibold leading-tight">
              Free Hours First, Overage Second
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              Every reservation calculates free hours remaining before applying any contracted overage rate — and restores hours automatically if cancelled.
            </p>
          </div>
          <div className="mt-8 rounded-2xl bg-white/10 p-5 space-y-2 text-xs">
            <div className="flex justify-between"><span className="text-white/75">Standard Annual Quota</span><span className="font-semibold">50 hrs / yr</span></div>
            <div className="flex justify-between"><span className="text-white/75">Example Overage Rate</span><span className="font-semibold">₹500 / hr</span></div>
            <div className="flex justify-between"><span className="text-white/75">Cancellation Refund</span><span className="font-semibold text-[#6EE7B7]">Instant</span></div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
