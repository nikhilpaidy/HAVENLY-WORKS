import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const BENEFITS = [
  'Manage multiple hubs, opening hours, and UPI QR settlement details in one console.',
  'Create custom workspace types visible exclusively to your organization.',
  'Drill down Master Reservations: Hub → Client Company / Walk-in → Individual bookings.',
  'Schedule maintenance downtime blocks to prevent bookings during upkeep.',
  'Handle tenant helpdesk tickets and approve or reject emergency slot overrides.',
  'Track gross volume, 10% platform fee, 90% net earnings, and payout health in ₹ INR.'
];

export const ForOwnersPage: React.FC = () => {
  const portalUrl = import.meta.env.VITE_PORTAL_URL || 'http://localhost:5174';

  return (
    <div className="pb-16">
      <PageHero
        titleTop="For Space"
        titleBottom="Operators"
        eyebrow="Multi-Hub Operations"
        imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Modern commercial office hub"
        subtitle="Automate meeting room reservations, corporate tenant allowances, facilities ticketing, and monthly rupee invoicing across every coworking location."
        rightSlot={
          <a
            href={`${portalUrl}/admin/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] text-white dark:text-[#06140E] text-xs font-semibold transition-colors"
          >
            <span>Operator Login</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        }
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Reveal className="lg:col-span-7 rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-8 sm:p-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#091E15] dark:text-white mb-6">
            Built for daily hub control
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

        <Reveal delay={100} className="lg:col-span-5 rounded-[28px] bg-[#008C4A] text-white p-8 sm:p-10 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
              Revenue Split Model
            </span>
            <h3 className="font-display text-3xl font-semibold leading-tight">
              Simple 90% / 10% Operator Payouts
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              Every booking clearly separates gross rupee volume, the 10% HavenlyWork platform fee, and your 90% net partner earnings.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/15 p-4">
              <div className="font-display text-3xl font-bold">90%</div>
              <div className="text-xs text-white/80 mt-1">Operator Share</div>
            </div>
            <div className="rounded-2xl bg-white/15 p-4">
              <div className="font-display text-3xl font-bold">10%</div>
              <div className="text-xs text-white/80 mt-1">Platform Fee</div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
