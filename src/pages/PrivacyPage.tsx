import React from 'react';
import { Reveal } from '../components/Reveal';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-20 hw-page-enter">
      <div className="rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-8 sm:p-12 space-y-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008C4A] dark:text-[#34D399]">
          Legal Notice
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#091E15] dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#3E594D] dark:text-[#BDD4C8] leading-relaxed">
          HavenlyWork respects your privacy and collects only the account, booking, and communication information required to deliver coworking reservations, quota accounting, and billing statements.
        </p>
        <Reveal className="space-y-5 text-sm text-[#3E594D] dark:text-[#BDD4C8] leading-relaxed pt-4 border-t border-[#DCEAE3] dark:border-[#1B4030]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#091E15] dark:text-white mb-1.5">Data Usage</h2>
            <p>Reservation records, company GSTIN details, and support ticket conversations are strictly scoped to your organization and assigned coworking hub.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#091E15] dark:text-white mb-1.5">Security & Access</h2>
            <p>All portals communicate over encrypted HTTPS connections with role-based access control and immutable audit logging for administrative operations.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#091E15] dark:text-white mb-1.5">Contact</h2>
            <p>For data access or deletion requests, email hello@havenlyworks.paidybrothers.com.</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
};
