import React, { useState } from 'react';
import { ShieldCheck, Clock, Layers, Users, FileText, BarChart3, Smartphone, LifeBuoy } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { InteractiveScheduler } from '../components/InteractiveScheduler';

const FEATURES = [
  { icon: ShieldCheck, title: 'Zero-Overlap Slot Engine', desc: 'MongoDB transactions lock every discrete interval atomically so two teams can never double-book the same room.' },
  { icon: Clock, title: 'IST Live Availability', desc: 'Real-time schedules normalized to Indian Standard Time with buffer intervals and scheduled maintenance blocks.' },
  { icon: Layers, title: 'Global & Custom Types', desc: 'Super Admin defines standard workspace types once globally; operators add hub-specific types privately.' },
  { icon: Users, title: 'Role-Based Access Control', desc: 'Dedicated workflows for Super Admins, Coworking Operators, Front Desk Staff, and Corporate Tenant teams.' },
  { icon: FileText, title: 'Double-Entry Quota Ledger', desc: 'Every granted, reserved, released, and adjusted free hour is immutably recorded with running balance.' },
  { icon: BarChart3, title: 'Revenue Bifurcation', desc: 'Clear 10% platform share vs. 90% operator earnings split with settled and pending settlement tracking.' },
  { icon: Smartphone, title: 'Native Mobile App', desc: 'Guest explorer, Haversine nearby radius search, From-to-To booking, Day Pass conflict protection, and reviews.' },
  { icon: LifeBuoy, title: 'Helpdesk & Overrides', desc: 'Integrated facilities ticketing plus executive emergency slot override arbitration with automatic quota refund.' }
];

export const FeaturesPage: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="pb-16">
      <PageHero
        titleTop="Platform"
        titleBottom="Features"
        eyebrow="Complete Coworking OS"
        imageUrl="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Modern open workspace"
        subtitle="Everything operators, enterprises, and agile teams need to discover spaces, prevent double bookings, track allowances, and settle invoices."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            const isHighlighted = idx === active;
            return (
              <Reveal key={feat.title} delay={(idx % 4) * 60}>
                <div
                  onMouseEnter={() => setActive(idx)}
                  className={`rounded-2xl p-6 border h-full min-h-[210px] flex flex-col justify-between transition-all duration-500 ${
                    isHighlighted
                      ? 'bg-[#008C4A] border-[#008C4A] text-white -translate-y-1'
                      : 'bg-[#F3F9F6] dark:bg-[#0A1F16] border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isHighlighted ? 'bg-white/20 text-white' : 'bg-white dark:bg-[#0E2A1E] text-[#008C4A]'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-lg font-semibold leading-snug">{feat.title}</h3>
                  </div>
                  <p className={`text-xs leading-relaxed mt-4 ${isHighlighted ? 'text-white/90' : 'text-[#6B8579] dark:text-[#8FA89C]'}`}>
                    {feat.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Reveal>
          <InteractiveScheduler />
        </Reveal>
      </section>
    </div>
  );
};
