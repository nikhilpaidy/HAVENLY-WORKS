import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Leaf, Lightbulb, Maximize2, Coffee, Wifi, Monitor, Shield } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const VALUES = [
  { icon: Users, title: 'Community Building', desc: 'Connecting founders, engineers, and enterprise teams under one calm architectural roof.' },
  { icon: Leaf, title: 'Sustainable Actions', desc: 'Daylight-first floor plans, low-energy lighting, and mindful resource allocation across hubs.' },
  { icon: Lightbulb, title: 'Incubating Innovations', desc: 'Quiet focus rooms balanced with collaborative lounges designed for clear thinking.' },
  { icon: Maximize2, title: 'Room for Flexibility', desc: 'Move smoothly between hourly meeting rooms, day passes, and dedicated team cabins.' }
];

const FACILITIES = [
  { icon: Monitor, title: 'Modern Meeting Rooms', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80' },
  { icon: Coffee, title: 'Lounge & Coffee Bar', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80' },
  { icon: Wifi, title: 'Enterprise Fiber WiFi', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' },
  { icon: Shield, title: 'Secure Private Suites', img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80' }
];

export const AboutPage: React.FC = () => {
  const [activeValue, setActiveValue] = useState(1);

  return (
    <div className="pb-12">
      <PageHero
        titleTop="About"
        titleBottom="HavenlyWork"
        eyebrow="Empowering Collaboration, Fostering Innovation"
        imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Team collaborating inside HavenlyWork"
        subtitle="We redefine the coworking experience with flexible workspaces, conflict-free meeting room scheduling, and transparent corporate allowances built for ambitious teams."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Reveal className="rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-7 sm:p-12">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#091E15] dark:text-white">
              Our Values
            </h2>
            <Link to="/features" className="text-xs sm:text-sm font-medium text-[#3E594D] dark:text-[#8FA89C] hover:text-[#008C4A] inline-flex items-center gap-1.5">
              <span>See More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              const active = idx === activeValue;
              return (
                <div
                  key={val.title}
                  onMouseEnter={() => setActiveValue(idx)}
                  className={`rounded-2xl p-6 border transition-all duration-500 min-h-[200px] flex flex-col justify-between ${
                    active
                      ? 'bg-[#008C4A] border-[#008C4A] text-white -translate-y-1'
                      : 'bg-white dark:bg-[#0E2A1E] border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${active ? 'bg-white/20 text-white' : 'bg-[#ECFDF5] dark:bg-[#133827] text-[#008C4A]'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-xl font-semibold leading-snug">{val.title}</h3>
                  </div>
                  <p className={`text-xs leading-relaxed mt-4 ${active ? 'text-white/90' : 'text-[#6B8579] dark:text-[#8FA89C]'}`}>
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#091E15] dark:text-white">
            Our Work Facilities
          </h2>
          <p className="text-sm text-[#6B8579] dark:text-[#8FA89C] max-w-md">
            Every hub is outfitted for effortless hybrid work with acoustic meeting rooms, high-speed networks, and dedicated on-site managers.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACILITIES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 80} variant="scale">
              <div className="group">
                <div className="relative aspect-[4/4] rounded-[24px] overflow-hidden bg-[#E8F4EE] dark:bg-[#0E2A1E] hw-img-zoom">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[#091E15] dark:text-white">{item.title}</h3>
                  <span className="w-7 h-7 rounded-full bg-[#0A261B] dark:bg-[#00A859] text-white dark:text-[#06140E] flex items-center justify-center shrink-0">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
