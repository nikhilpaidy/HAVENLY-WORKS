import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pb-16">
      <PageHero
        titleTop="Contact"
        titleBottom="Our Team"
        eyebrow="Schedule a Private Walkthrough"
        imageUrl="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80"
        imageAlt="HavenlyWork hospitality desk"
        subtitle="Reach out to tour our coworking hubs in Hyderabad, onboard your company team, or partner as a workspace operator."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Reveal className="lg:col-span-5 rounded-[28px] bg-[#0A261B] text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-semibold leading-tight">
              Speak with HavenlyWork
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Our team responds Monday through Saturday, 9:00 AM to 7:00 PM IST.
            </p>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#6EE7B7]" />
              <span>+91 98450 12345</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#6EE7B7]" />
              <span>hello@havenlyworks.paidybrothers.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#6EE7B7]" />
              <span>Plot 12, Hitec City Road, Madhapur, Hyderabad</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7 rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-8 sm:p-10">
          {submitted ? (
            <div className="py-14 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#ECFDF5] dark:bg-[#0E2A1E] text-[#00A859] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#091E15] dark:text-white">
                Message Received
              </h3>
              <p className="text-sm text-[#6B8579] max-w-sm mx-auto">
                Thank you, {name}. Our hospitality coordinator will contact you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">Full Name *</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">Phone Number</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] text-white dark:text-[#06140E] font-semibold transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </div>
  );
};
