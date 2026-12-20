import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, X, ArrowUpRight } from 'lucide-react';
import { HavenlyLogo } from './HavenlyLogo';
import { ThemeToggle } from './ThemeToggle';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchValue.trim();
    setSearchOpen(false);
    setSearchValue('');
    navigate(q ? `/meeting-rooms?search=${encodeURIComponent(q)}` : '/meeting-rooms');
  };

  const navLinks = [
    { label: 'Spaces', to: '/meeting-rooms' },
    { label: 'About', to: '/about' },
    { label: 'Features', to: '/features' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Insights', to: '/blog' }
  ];

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 dark:bg-[#06140E]/92 backdrop-blur-md border-b border-[#DCEAE3] dark:border-[#1B4030]'
          : 'bg-white dark:bg-[#06140E]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link to="/" className="shrink-0 flex items-center">
            <HavenlyLogo height={30} variant="horizontal" />
          </Link>
          <span className="hidden xl:inline-block h-5 w-px bg-[#DCEAE3] dark:bg-[#1B4030]" />
          <span className="hidden xl:inline-block text-[11px] font-medium text-[#6B8579] dark:text-[#8FA89C] leading-tight">
            Space for Togetherness
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-300 ${
                isActive(item.to)
                  ? 'bg-[#E8F4EE] dark:bg-[#0E2A1E] text-[#008C4A] dark:text-[#34D399]'
                  : 'text-[#3E594D] dark:text-[#BDD4C8] hover:text-[#091E15] dark:hover:text-white hover:bg-[#F3F9F6] dark:hover:bg-[#0E2A1E]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search spaces"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[#DCEAE3] dark:border-[#1B4030] bg-white dark:bg-[#0E2A1E] text-[#0A3826] dark:text-[#6EE7B7] hover:bg-[#ECFDF5] dark:hover:bg-[#133827] transition-all duration-300"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <ThemeToggle />

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[#DCEAE3] dark:border-[#1B4030] bg-white dark:bg-[#0E2A1E] text-[#0A3826] dark:text-[#6EE7B7] hover:bg-[#ECFDF5] dark:hover:bg-[#133827] transition-all duration-300"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <Link
            to="/login"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] dark:hover:bg-[#34D399] text-white dark:text-[#06140E] text-[13px] font-semibold transition-all duration-300"
          >
            Login
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[#DCEAE3] dark:border-[#1B4030] bg-white dark:bg-[#06140E] hw-page-enter">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-[#008C4A] shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search meeting rooms, private offices, desks, or hubs..."
              className="flex-1 bg-transparent text-sm text-[#091E15] dark:text-white placeholder:text-[#6B8579] focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#00A859] hover:bg-[#008C4A] text-white text-xs font-semibold transition-colors"
            >
              Find Space
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-[#DCEAE3] dark:border-[#1B4030] bg-[#F3F9F6] dark:bg-[#0A1F16] hw-page-enter">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B8579]">
                Explore Spaces
              </div>
              <div className="flex flex-col gap-1.5">
                {[
                  { label: 'All Workspaces & Rooms', to: '/meeting-rooms' },
                  { label: 'Pricing & Quota Plans', to: '/pricing' },
                  { label: 'How It Works', to: '/how-it-works' },
                  { label: 'Platform Features', to: '/features' }
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="group flex items-center justify-between py-2 text-sm font-medium text-[#091E15] dark:text-[#ECFDF5] border-b border-[#DCEAE3]/70 dark:border-[#1B4030] hover:text-[#008C4A] dark:hover:text-[#34D399] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B8579]">
                Solutions
              </div>
              <div className="flex flex-col gap-1.5">
                {[
                  { label: 'For Coworking Owners', to: '/for-owners' },
                  { label: 'For Client Companies', to: '/for-companies' },
                  { label: 'About HavenlyWork', to: '/about' },
                  { label: 'Insights & Blog', to: '/blog' }
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="group flex items-center justify-between py-2 text-sm font-medium text-[#091E15] dark:text-[#ECFDF5] border-b border-[#DCEAE3]/70 dark:border-[#1B4030] hover:text-[#008C4A] dark:hover:text-[#34D399] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B8579]">
                Connect & Access
              </div>
              <div className="flex flex-col gap-1.5">
                {[
                  { label: 'Contact & Tours', to: '/contact' },
                  { label: 'Portal Login Directory', to: '/login' },
                  { label: 'Privacy Policy', to: '/privacy' },
                  { label: 'Terms of Service', to: '/terms' }
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="group flex items-center justify-between py-2 text-sm font-medium text-[#091E15] dark:text-[#ECFDF5] border-b border-[#DCEAE3]/70 dark:border-[#1B4030] hover:text-[#008C4A] dark:hover:text-[#34D399] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
