import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, Play, Check } from 'lucide-react';
import { SpinStamp } from './SpinStamp';
import { Reveal } from './Reveal';

export const Footer: React.FC = () => {
  const portalUrl = import.meta.env.VITE_PORTAL_URL || 'http://localhost:5174';
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-white dark:bg-[#06140E] pt-16 pb-10 transition-colors duration-300">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-5">
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#091E15] dark:text-[#ECFDF5]">
                Let’s Keep in
                <br />
                Touch with Us!
              </h2>
              <p className="text-sm text-[#6B8579] dark:text-[#8FA89C] leading-relaxed max-w-sm">
                Connect with our workspace team to explore coworking hubs, corporate quotas, and private offices across Hyderabad.
              </p>
            </div>

            <div className="space-y-3.5 text-sm text-[#091E15] dark:text-[#E8F4EE]">
              <div className="flex items-center justify-between gap-4">
                <Phone className="w-4 h-4 text-[#008C4A] shrink-0" />
                <span className="font-medium">+91 98450 12345</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <Mail className="w-4 h-4 text-[#008C4A] shrink-0" />
                <span className="font-medium">hello@havenlyworks.paidybrothers.com</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <MapPin className="w-4 h-4 text-[#008C4A] shrink-0" />
                <span className="font-medium text-right">Madhapur, Hitec City, Hyderabad</span>
              </div>
            </div>

            <div className="pt-8 border-t border-[#DCEAE3] dark:border-[#1B4030] grid grid-cols-3 gap-6 text-xs sm:text-[13px]">
              <div className="space-y-2.5">
                <div className="font-semibold text-[#091E15] dark:text-white">Company</div>
                <ul className="space-y-2 text-[#6B8579] dark:text-[#8FA89C]">
                  <li><Link to="/about" className="hover:text-[#008C4A] transition-colors">About Us</Link></li>
                  <li><Link to="/features" className="hover:text-[#008C4A] transition-colors">Features</Link></li>
                  <li><Link to="/contact" className="hover:text-[#008C4A] transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <div className="font-semibold text-[#091E15] dark:text-white">Solutions</div>
                <ul className="space-y-2 text-[#6B8579] dark:text-[#8FA89C]">
                  <li><Link to="/for-owners" className="hover:text-[#008C4A] transition-colors">For Owners</Link></li>
                  <li><Link to="/for-companies" className="hover:text-[#008C4A] transition-colors">For Teams</Link></li>
                  <li><Link to="/pricing" className="hover:text-[#008C4A] transition-colors">Pricing</Link></li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <div className="font-semibold text-[#091E15] dark:text-white">Portals</div>
                <ul className="space-y-2 text-[#6B8579] dark:text-[#8FA89C]">
                  <li>
                    <a href={`${portalUrl}/super-admin/login`} target="_blank" rel="noopener noreferrer" className="hover:text-[#008C4A] transition-colors">
                      Super Admin
                    </a>
                  </li>
                  <li>
                    <a href={`${portalUrl}/admin/login`} target="_blank" rel="noopener noreferrer" className="hover:text-[#008C4A] transition-colors">
                      Operator
                    </a>
                  </li>
                  <li>
                    <a href={`${portalUrl}/client/login`} target="_blank" rel="noopener noreferrer" className="hover:text-[#008C4A] transition-colors">
                      Client Login
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} variant="scale" className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] sm:min-h-[440px] rounded-[28px] overflow-hidden bg-[#0A3826] hw-img-zoom">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
                alt="HavenlyWork modern architectural workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061F15]/85 via-[#061F15]/30 to-[#061F15]/20" />

              <div className="absolute top-6 right-6 hidden sm:block">
                <SpinStamp size={116} />
              </div>

              <div className="absolute bottom-7 left-7 right-7 sm:right-auto sm:w-[62%]">
                <div className="text-lg font-display font-semibold text-white mb-3">
                  Newsletter
                </div>
                {subscribed ? (
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7]">
                    <Check className="w-4 h-4" />
                    <span>Subscribed to HavenlyWork updates.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex items-center border-b border-white/60 pb-2 gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="flex-1 bg-transparent text-sm text-white placeholder:text-white/70 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>

              <Link
                to="/login"
                className="hidden sm:inline-flex absolute bottom-0 right-0 items-center gap-2 bg-white dark:bg-[#06140E] text-[#091E15] dark:text-[#ECFDF5] rounded-tl-[24px] pt-4 pl-6 pr-5 pb-3 text-xs font-semibold hover:text-[#008C4A] dark:hover:text-[#34D399] transition-colors"
              >
                <span>Open Portal Gateway</span>
                <Play className="w-3 h-3 fill-current" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DCEAE3] dark:border-[#1B4030] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B8579] dark:text-[#8FA89C]">
          <p>© {new Date().getFullYear()} HavenlyWork. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/blog" className="hover:text-[#008C4A] transition-colors">Blog</Link>
            <Link to="/privacy" className="hover:text-[#008C4A] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#008C4A] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
