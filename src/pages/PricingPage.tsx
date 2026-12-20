import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { BookingInquiryModal } from '../components/BookingInquiryModal';

const PLANS = [
  {
    badge: 'Basic',
    price: '₹4,999',
    note: 'Charged per month',
    sub: '50 hrs annual meeting allowance',
    featured: false,
    features: [
      'Open flex desk access across primary hub',
      'High-speed fiber WiFi & coffee bar',
      'Real-time IST slot booking',
      'Standard guest pass requests',
      'Digital statements in INR'
    ]
  },
  {
    badge: 'Premium',
    price: '₹14,999',
    note: 'Charged per month',
    sub: 'Free walkthrough available',
    featured: true,
    features: [
      'Dedicated desk & private suite access',
      'Meeting room allowance pool included',
      'Role-based team self-booking portal',
      'Helpdesk & priority facilities support',
      'Automated overage ledger tracking'
    ]
  },
  {
    badge: 'Enterprise',
    price: '₹29,999',
    note: 'Charged per month',
    sub: 'Custom multi-hub plans',
    featured: false,
    features: [
      'Enclosed team cabins across all hubs',
      'Custom annual free-hour quota pools',
      'GST-compliant corporate invoicing',
      'Emergency override arbitration desk',
      'Dedicated operator account manager'
    ]
  }
];

export const PricingPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="pb-16">
      <PageHero
        titleTop="Pricing &"
        titleBottom="Quota Plans"
        eyebrow="Transparent INR Billing"
        imageUrl="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80"
        imageAlt="HavenlyWork executive floor"
        subtitle="Simple rupee plans with predictable meeting room allowances, zero hidden fees, and automatic ledger tracking when your team scales."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PLANS.map((plan, idx) => (
            <Reveal key={plan.badge} delay={idx * 90} variant="scale">
              <div
                className={`relative rounded-[28px] pt-16 pb-9 px-8 border h-full flex flex-col justify-between hw-card ${
                  plan.featured
                    ? 'bg-[#E8F4EE] dark:bg-[#0E2A1E] border-[#00A859]/40'
                    : 'bg-[#F3F9F6] dark:bg-[#0A1F16] border-[#DCEAE3] dark:border-[#1B4030]'
                }`}
              >
                <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-white dark:bg-[#06140E] rounded-b-[20px] px-4 pb-2.5 transition-colors duration-300">
                  <span
                    className={`inline-block px-7 py-2 rounded-full text-sm font-semibold ${
                      plan.featured ? 'bg-[#008C4A] text-white' : 'bg-[#0A261B] dark:bg-[#1B4030] text-white'
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <ul className="space-y-4 my-6 text-sm text-[#091E15] dark:text-[#E8F4EE]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#008C4A] dark:text-[#34D399] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-[#DCEAE3] dark:border-[#1B4030] space-y-5">
                  <div className="flex items-end justify-between gap-4">
                    <div className="text-[11px] text-[#6B8579] dark:text-[#8FA89C]">
                      <div>{plan.note}</div>
                      <div>{plan.sub}</div>
                    </div>
                    <div className={`font-display text-4xl font-semibold ${plan.featured ? 'text-[#008C4A] dark:text-[#34D399]' : 'text-[#091E15] dark:text-white'}`}>
                      {plan.price}
                    </div>
                  </div>
                  <button
                    onClick={() => setModalOpen(true)}
                    className={`w-full py-3 rounded-full text-xs font-semibold transition-all ${
                      plan.featured
                        ? 'bg-[#008C4A] hover:bg-[#0A261B] text-white'
                        : 'bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] text-white dark:text-[#06140E]'
                    }`}
                  >
                    Request This Plan
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#091E15] dark:text-white">
              Need custom operator revenue terms?
            </h3>
            <p className="text-sm text-[#6B8579] dark:text-[#8FA89C] mt-1">
              Talk with our team about multi-hub onboarding, 10% / 90% revenue bifurcation, and white-label deployments.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A261B] hover:bg-[#008C4A] text-white text-xs font-semibold transition-colors"
          >
            <span>Contact Sales</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Reveal>
      </section>

      <BookingInquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};
