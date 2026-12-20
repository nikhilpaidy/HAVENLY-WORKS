import React from 'react';
import { ArrowRight, Building, Briefcase, Shield } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export const LoginGatewayPage: React.FC = () => {
  const portalUrl = import.meta.env.VITE_PORTAL_URL || 'http://localhost:5174';

  const portals = [
    {
      title: 'Super Admin',
      desc: 'Platform governance, operator payouts (10% / 90%), global workspace types, telemetry, and CMS.',
      href: `${portalUrl}/super-admin/login`,
      icon: Shield,
      highlight: false
    },
    {
      title: 'Coworking Admin',
      desc: 'Manage hubs, meeting rooms, client companies, reservations, helpdesk, and billing ledgers.',
      href: `${portalUrl}/admin/login`,
      icon: Building,
      highlight: true
    },
    {
      title: 'Client Company',
      desc: 'Discover rooms, reserve IST slots, track free-hour quota balances, and view invoices.',
      href: `${portalUrl}/client/login`,
      icon: Briefcase,
      highlight: false
    }
  ];

  return (
    <div className="pb-16">
      <PageHero
        titleTop="Portal"
        titleBottom="Access"
        eyebrow="Dedicated Role Gateways"
        imageUrl="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80"
        imageAlt="HavenlyWork portal workspace"
        subtitle="Select your dedicated workspace portal below to sign in securely."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {portals.map((p, idx) => {
          const Icon = p.icon;
          return (
            <Reveal key={p.title} delay={idx * 80} variant="scale">
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between min-h-[260px] rounded-[26px] p-8 border hw-card h-full ${
                  p.highlight
                    ? 'bg-[#008C4A] border-[#008C4A] text-white'
                    : 'bg-[#F3F9F6] dark:bg-[#0A1F16] border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white'
                }`}
              >
                <div className="space-y-4">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${p.highlight ? 'bg-white/20 text-white' : 'bg-white dark:bg-[#0E2A1E] text-[#008C4A]'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-2xl font-semibold">{p.title}</h2>
                  <p className={`text-sm leading-relaxed ${p.highlight ? 'text-white/90' : 'text-[#6B8579] dark:text-[#8FA89C]'}`}>
                    {p.desc}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold">
                  <span>Open Login</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
};
