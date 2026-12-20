import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { InteractiveScheduler } from '../components/InteractiveScheduler';

const STEPS = [
  { num: '01', title: 'Discover Your Hub', desc: 'Explore verified coworking hubs, filter by workspace type or capacity, and inspect real amenities and ₹ INR rates.' },
  { num: '02', title: 'Pick From → To Slots (IST)', desc: 'Select exact start and end times aligned to room intervals. Day Pass options automatically block when partial bookings exist.' },
  { num: '03', title: 'Automatic Quota Deduction', desc: 'Corporate free hours are applied first. Only extra overage hours are billed at your contracted rate and locked into a snapshot.' },
  { num: '04', title: 'Atomic Lock & Check-In', desc: 'Every interval locks inside a database transaction to guarantee zero overlap, followed by instant alerts and easy front-desk check-in.' }
];

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="pb-16">
      <PageHero
        titleTop="How It"
        titleBottom="Works"
        eyebrow="Conflict-Free Scheduling"
        imageUrl="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Modern conference suite"
        subtitle="From discovering nearby hubs to atomic reservation locking and transparent INR statements — four calm steps with zero spreadsheets."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 80}>
              <div className="rounded-[24px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-7 h-full flex flex-col justify-between min-h-[240px] hw-card">
                <div className="font-display text-4xl font-semibold text-[#008C4A] dark:text-[#34D399]">
                  {step.num}
                </div>
                <div className="space-y-2 mt-6">
                  <h3 className="font-display text-xl font-semibold text-[#091E15] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#6B8579] dark:text-[#8FA89C] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Reveal>
          <InteractiveScheduler />
        </Reveal>
        <div className="mt-10 text-center">
          <Link
            to="/meeting-rooms"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0A261B] hover:bg-[#008C4A] text-white text-xs font-semibold transition-colors"
          >
            <span>Browse Live Spaces</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
