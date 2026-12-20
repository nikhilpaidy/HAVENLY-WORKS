import React from 'react';
import { Reveal } from '../components/Reveal';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-20 hw-page-enter">
      <div className="rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-8 sm:p-12 space-y-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008C4A] dark:text-[#34D399]">
          Legal Notice
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#091E15] dark:text-white">
          Terms of Service
        </h1>
        <p className="text-sm text-[#3E594D] dark:text-[#BDD4C8] leading-relaxed">
          By accessing HavenlyWork workspaces, mobile apps, or web portals, corporate tenants, guests, and operators agree to abide by these reservation and billing terms.
        </p>
        <Reveal className="space-y-5 text-sm text-[#3E594D] dark:text-[#BDD4C8] leading-relaxed pt-4 border-t border-[#DCEAE3] dark:border-[#1B4030]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#091E15] dark:text-white mb-1.5">Reservations & Allowances</h2>
            <p>Confirmed slots are locked atomically in Indian Standard Time. Cancellations prior to completion automatically restore applied free-hour quota credits.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#091E15] dark:text-white mb-1.5">Payments & Currency</h2>
            <p>All pricing, overage calculations, invoices, and partner payouts are denominated in Indian Rupees (₹ INR).</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#091E15] dark:text-white mb-1.5">Facility Conduct</h2>
            <p>Members agree to respect room capacities, acoustic standards, and hub operating hours set by their assigned coworking operator.</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
};
