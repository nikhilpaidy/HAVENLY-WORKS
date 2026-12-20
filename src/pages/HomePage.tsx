import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Users,
  Leaf,
  Lightbulb,
  Maximize2,
  Plus
} from 'lucide-react';
import {
  BlogPostItem,
  formatINR,
  getMediaUrl,
  getPublicLocations,
  getPublicRooms,
  getPublicWorkspaceTypes,
  getPublishedBlogs,
  PublicLocation,
  PublicRoom,
  PublicWorkspaceType
} from '../services/api';
import { Reveal } from '../components/Reveal';
import { BookingInquiryModal } from '../components/BookingInquiryModal';
import { InteractiveScheduler } from '../components/InteractiveScheduler';

interface HeroSlide {
  id: string;
  headlineTop: string;
  headlineBottom: string;
  description: string;
  imageUrl: string;
  ctaLabel: string;
  room?: PublicRoom;
}

const DEFAULT_HERO_IMAGES = [
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=85'
];

const SPACE_CATEGORIES = [
  {
    code: 'PRIVATE_OFFICE',
    firstWord: 'Private',
    secondWord: 'Offices',
    subtitle: 'Secluded, secure, and fully furnished team suites.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80'
  },
  {
    code: 'FLEX_DESK',
    firstWord: 'Open',
    secondWord: 'Desks',
    subtitle: 'Flexible stations crafted for focused solo work.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80'
  },
  {
    code: 'MEETING_ROOM',
    firstWord: 'Meeting',
    secondWord: 'Rooms',
    subtitle: 'Equipped with displays, video bars, and acoustic glass.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80'
  },
  {
    code: 'DAY_PASS',
    firstWord: 'Day',
    secondWord: 'Pass',
    subtitle: 'Instant workspace access with lounge & coffee perks.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80'
  }
];

const VALUES_DATA = [
  {
    icon: Users,
    titleTop: 'Community',
    titleBottom: 'Building',
    description: 'Building a space where every team feels welcome, supported, and connected.'
  },
  {
    icon: Leaf,
    titleTop: 'Sustainable',
    titleBottom: 'Actions',
    description: 'Thoughtful operations designed around daylight, efficiency, and mindful energy use.'
  },
  {
    icon: Lightbulb,
    titleTop: 'Incubating',
    titleBottom: 'Innovations',
    description: 'Encouraging new ideas, cross-team collaboration, and measurable business growth.'
  },
  {
    icon: Maximize2,
    titleTop: 'Room for',
    titleBottom: 'Flexibility',
    description: 'Scale seamlessly from day passes and hot desks to full executive floors.'
  }
];

const PRICING_PLANS = [
  {
    badge: 'Basic',
    price: '₹4,999',
    note: 'Charged per month',
    sub: '50 hrs annual room quota',
    featured: false,
    features: [
      'Open flex desk access',
      'Complimentary coffee & WiFi',
      'Real-time IST slot booking'
    ]
  },
  {
    badge: 'Premium',
    price: '₹14,999',
    note: 'Charged per month',
    sub: 'Free trial available',
    featured: true,
    features: [
      'Dedicated desk & private suite',
      'Meeting room allowance pool',
      'Priority hub & staff support'
    ]
  },
  {
    badge: 'Enterprise',
    price: '₹29,999',
    note: 'Charged per month',
    sub: 'Multi-hub corporate plan',
    featured: false,
    features: [
      'Private cabins across hubs',
      'GST invoicing & team roles',
      'Automated overage ledger'
    ]
  }
];

const AVATARS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80'
];

export const HomePage: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeValueIdx, setActiveValueIdx] = useState(1);
  const [locations, setLocations] = useState<PublicLocation[]>([]);
  const [rooms, setRooms] = useState<PublicRoom[]>([]);
  const [workspaceTypes, setWorkspaceTypes] = useState<PublicWorkspaceType[]>([]);
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<PublicRoom | null>(null);

  useEffect(() => {
    Promise.all([
      getPublicLocations(),
      getPublicRooms({ limit: 12 }),
      getPublicWorkspaceTypes(),
      getPublishedBlogs()
    ]).then(([locs, rms, types, blgs]) => {
      setLocations(locs);
      setRooms(rms);
      setWorkspaceTypes(types);
      setBlogs(blgs.slice(0, 3));
    });
  }, []);

  const slides: HeroSlide[] = [
    {
      id: 'slide-1',
      headlineTop: 'Work Better,',
      headlineBottom: 'Together',
      description: 'An inspiring coworking network built for startups, enterprises, and agile teams to achieve greatness.',
      imageUrl: rooms[0]?.photos?.[0] ? getMediaUrl(rooms[0].photos[0]) : DEFAULT_HERO_IMAGES[0],
      ctaLabel: 'Book Now',
      room: rooms[0]
    },
    {
      id: 'slide-2',
      headlineTop: 'Meet Smarter,',
      headlineBottom: 'Zero Overlap',
      description: 'Atomic slot locks, corporate free-hour quotas, and live IST availability across every hub.',
      imageUrl: rooms[1]?.photos?.[0] ? getMediaUrl(rooms[1].photos[0]) : DEFAULT_HERO_IMAGES[1],
      ctaLabel: 'Book a Room',
      room: rooms[1]
    },
    {
      id: 'slide-3',
      headlineTop: 'Scale Faster,',
      headlineBottom: 'Every Hub',
      description: 'Seamless operator control, transparent ₹ INR billing, and modern workspaces across Hyderabad.',
      imageUrl: rooms[2]?.photos?.[0] ? getMediaUrl(rooms[2].photos[0]) : DEFAULT_HERO_IMAGES[2],
      ctaLabel: 'Reserve Today',
      room: rooms[2]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeSlide];
  const featuredHub = locations[activeSlide % Math.max(1, locations.length)] || null;
  const featuredHubImage = featuredHub?.images?.[0]
    ? getMediaUrl(featuredHub.images[0])
    : 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80';

  const trustNames =
    locations.length > 0
      ? locations.map((l) => l.name)
      : ['Madhapur Hub', 'Hitec City', 'Gachibowli', 'Financial District', 'Kondapur', 'Jubilee Hills'];

  const handleOpenBooking = (room?: PublicRoom | null) => {
    setSelectedRoom(room || null);
    setBookingOpen(true);
  };

  return (
    <div className="bg-white dark:bg-[#06140E] transition-colors duration-300">
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-8">
        <div className="relative rounded-[28px] overflow-hidden min-h-[500px] sm:min-h-[580px] lg:min-h-[620px] bg-[#0A3826]">
          {slides.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.headlineTop}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1100ms] hw-ease ${
                idx === activeSlide
                  ? 'opacity-100 scale-105'
                  : 'opacity-0 scale-100 pointer-events-none'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#061F15]/80 via-[#061F15]/25 to-[#061F15]/20" />

          <div className="absolute top-6 left-6 flex items-center gap-3 z-20">
            <button
              onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-white/40 bg-[#061F15]/25 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white hover:text-[#091E15] transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-white/40 bg-[#061F15]/25 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white hover:text-[#091E15] transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute top-7 right-7 hidden sm:flex items-center gap-1.5 z-20">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === activeSlide ? 'w-8 bg-[#34D399]' : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>

          <div className="relative z-10 h-full min-h-[500px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:pr-[340px]">
              <div className="space-y-6 max-w-2xl">
                <h1
                  key={currentSlide.id}
                  className="font-display text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.03em] leading-[1.03] text-white hw-page-enter"
                >
                  <span className="block">{currentSlide.headlineTop}</span>
                  <span className="mt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                    <span className="inline-flex items-center -space-x-2.5 bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-1.5 pr-2">
                      {AVATARS.map((url, idx) => (
                        <img
                          key={idx}
                          src={url}
                          alt="Member"
                          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-white"
                        />
                      ))}
                      <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#00A859] border-2 border-white text-white flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </span>
                    </span>
                    <span>{currentSlide.headlineBottom}</span>
                  </span>
                </h1>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => handleOpenBooking(currentSlide.room)}
                    className="px-7 py-3 rounded-full bg-white text-[#091E15] hover:bg-[#00A859] hover:text-white text-xs sm:text-sm font-semibold transition-all duration-300"
                  >
                    {currentSlide.ctaLabel}
                  </button>
                  <Link
                    to="/about"
                    className="px-7 py-3 rounded-full border border-white/60 text-white hover:bg-white/15 text-xs sm:text-sm font-medium backdrop-blur-sm transition-all duration-300"
                  >
                    Read More
                  </Link>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-white/90 max-w-xs leading-relaxed">
                {currentSlide.description}
              </p>
            </div>
          </div>

          <Link
            to={featuredHub ? `/meeting-rooms?locationId=${featuredHub._id}` : '/meeting-rooms'}
            className="hidden lg:block absolute bottom-0 right-0 w-[310px] bg-white dark:bg-[#06140E] rounded-tl-[28px] p-5 pb-3 pr-3 z-20 group transition-colors duration-300"
          >
            <div className="absolute -top-5 right-5 w-11 h-11 rounded-full bg-[#008C4A] group-hover:bg-[#0A261B] dark:group-hover:bg-[#34D399] text-white dark:group-hover:text-[#06140E] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] leading-relaxed text-[#3E594D] dark:text-[#BDD4C8] mb-3 pr-8">
              {featuredHub
                ? `${featuredHub.totalWorkspaces || 0} spaces live from ${formatINR(featuredHub.minHourlyRate || 150)}/hr.`
                : 'Explore verified hubs and meeting suites across Hyderabad.'}
            </p>
            <div className="relative rounded-2xl overflow-hidden h-[112px] bg-[#E8F4EE] dark:bg-[#0E2A1E]">
              <img
                src={featuredHubImage}
                alt={featuredHub?.name || 'Featured location'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061F15]/45 to-transparent" />
              <div className="absolute bottom-0 left-0 bg-white dark:bg-[#06140E] rounded-tr-2xl px-3.5 py-2 transition-colors duration-300">
                <div className="font-display text-sm font-semibold leading-tight text-[#091E15] dark:text-white max-w-[160px] truncate">
                  {featuredHub ? featuredHub.name : 'New Location'}
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 overflow-hidden">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="hw-marquee-track items-center gap-14 py-2">
            {[...trustNames, ...trustNames].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="font-display text-sm sm:text-base font-bold tracking-tight text-[#0A3826]/70 dark:text-[#8FA89C] whitespace-nowrap"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Reveal className="rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-7 sm:p-10 lg:p-12">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#091E15] dark:text-[#ECFDF5]">
              Our Values
            </h2>
            <Link
              to="/features"
              className="text-xs sm:text-sm font-medium text-[#3E594D] dark:text-[#8FA89C] hover:text-[#008C4A] dark:hover:text-[#34D399] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>See More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES_DATA.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = idx === activeValueIdx;
              return (
                <div
                  key={item.titleTop}
                  onMouseEnter={() => setActiveValueIdx(idx)}
                  onFocus={() => setActiveValueIdx(idx)}
                  tabIndex={0}
                  className={`rounded-2xl p-6 sm:p-7 border transition-all duration-500 hw-ease cursor-default flex flex-col justify-between min-h-[210px] ${
                    isHighlighted
                      ? 'bg-[#008C4A] border-[#008C4A] text-white shadow-lg shadow-[#008C4A]/15 -translate-y-1'
                      : 'bg-white dark:bg-[#0E2A1E] border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-[#ECFDF5]'
                  }`}
                >
                  <div className="space-y-4">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        isHighlighted
                          ? 'bg-white/20 text-white'
                          : 'bg-[#ECFDF5] dark:bg-[#133827] text-[#008C4A] dark:text-[#34D399]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-xl sm:text-[22px] font-semibold leading-snug tracking-[-0.015em]">
                      <span className="block">{item.titleTop}</span>
                      <span className="block">{item.titleBottom}</span>
                    </h3>
                  </div>
                  <p
                    className={`mt-5 text-xs sm:text-[13px] leading-relaxed transition-colors duration-300 ${
                      isHighlighted ? 'text-white/90' : 'text-[#6B8579] dark:text-[#8FA89C]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <Reveal className="text-center mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#091E15] dark:text-[#ECFDF5]">
            Explore Spaces
          </h2>
          <p className="mt-3 text-sm text-[#6B8579] dark:text-[#8FA89C]">
            {workspaceTypes.length > 0
              ? `${workspaceTypes.length} live workspace categories ready across ${locations.length || 'our'} hubs.`
              : 'Curated rooms, desks, and suites engineered for focus.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPACE_CATEGORIES.map((space, idx) => (
            <Reveal key={space.code} delay={idx * 80} variant="scale">
              <Link
                to={`/meeting-rooms?workspaceType=${space.code}`}
                className="group block"
              >
                <div className="relative rounded-[24px] overflow-hidden aspect-[4/5] bg-[#E8F4EE] dark:bg-[#0E2A1E] hw-img-zoom">
                  <img
                    src={space.image}
                    alt={`${space.firstWord} ${space.secondWord}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061F15]/40 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute top-0 right-0 bg-white dark:bg-[#06140E] rounded-bl-[26px] pb-2 pl-2 pt-0 pr-0 transition-colors duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#0A261B] group-hover:bg-[#00A859] dark:bg-[#00A859] dark:group-hover:bg-[#34D399] text-white dark:text-[#06140E] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                      <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    </div>
                  </div>

                  <div className="hw-bubble-pill absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-24 h-24 rounded-full bg-[#0A261B]/80 backdrop-blur-md border border-white/25 text-white flex flex-col items-center justify-center text-center text-[11px] font-semibold leading-tight px-2">
                      <span>View</span>
                      <span>Available</span>
                      <span>Dates</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#091E15] dark:text-[#ECFDF5] group-hover:text-[#008C4A] dark:group-hover:text-[#34D399] transition-colors">
                    <span>{space.firstWord} </span>
                    <span className="font-normal text-[#6B8579] dark:text-[#8FA89C]">
                      {space.secondWord}
                    </span>
                  </h3>
                  <p className="mt-1 text-xs text-[#6B8579] dark:text-[#8FA89C] leading-relaxed">
                    {space.subtitle}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Reveal>
          <InteractiveScheduler />
        </Reveal>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <Reveal className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#091E15] dark:text-[#ECFDF5]">
            Pricing Plan
          </h2>
          <p className="mt-3 text-sm text-[#6B8579] dark:text-[#8FA89C]">
            Transparent rupee plans built for individuals, growing startups, and multi-hub enterprises.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PRICING_PLANS.map((plan, idx) => (
            <Reveal key={plan.badge} delay={idx * 90} variant="scale">
              <div
                className={`relative rounded-[26px] pt-14 pb-8 px-7 sm:px-8 border hw-card h-full flex flex-col justify-between ${
                  plan.featured
                    ? 'bg-[#E8F4EE] dark:bg-[#0E2A1E] border-[#00A859]/40'
                    : 'bg-[#F3F9F6] dark:bg-[#0A1F16] border-[#DCEAE3] dark:border-[#1B4030]'
                }`}
              >
                <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-white dark:bg-[#06140E] rounded-b-[20px] px-4 pb-2.5 pt-0 transition-colors duration-300">
                  <span
                    className={`inline-block px-7 py-2 rounded-full text-sm font-semibold ${
                      plan.featured
                        ? 'bg-[#008C4A] text-white'
                        : 'bg-[#0A261B] dark:bg-[#1B4030] text-white'
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <ul className="space-y-3.5 text-center text-sm text-[#091E15] dark:text-[#E8F4EE] my-6">
                  {plan.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-[#DCEAE3] dark:border-[#1B4030] flex items-end justify-between gap-4">
                  <div className="text-[11px] leading-relaxed text-[#6B8579] dark:text-[#8FA89C]">
                    <div>{plan.note}</div>
                    <div>{plan.sub}</div>
                  </div>
                  <div
                    className={`font-display text-3xl sm:text-4xl font-semibold tracking-tight ${
                      plan.featured
                        ? 'text-[#008C4A] dark:text-[#34D399]'
                        : 'text-[#091E15] dark:text-white'
                    }`}
                  >
                    {plan.price}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] dark:hover:bg-[#34D399] text-white dark:text-[#06140E] text-xs font-semibold transition-all duration-300"
          >
            <span>Compare All Plans</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {blogs.length > 0 && (
        <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Reveal className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008C4A] dark:text-[#34D399]">
                Journal
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#091E15] dark:text-white mt-1">
                Latest Insights
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-xs sm:text-sm font-medium text-[#3E594D] dark:text-[#8FA89C] hover:text-[#008C4A] inline-flex items-center gap-1.5"
            >
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((post, idx) => (
              <Reveal key={post._id} delay={idx * 80}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group block rounded-[24px] overflow-hidden border border-[#DCEAE3] dark:border-[#1B4030] bg-[#F3F9F6] dark:bg-[#0A1F16] hw-card h-full"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#E8F4EE] dark:bg-[#0E2A1E] hw-img-zoom">
                    {post.coverImageUrl && (
                      <img
                        src={getMediaUrl(post.coverImageUrl)}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="text-[11px] font-semibold text-[#008C4A] dark:text-[#34D399]">
                      {post.readTimeMinutes || 4} min read
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#091E15] dark:text-white group-hover:text-[#008C4A] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#6B8579] dark:text-[#8FA89C] line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <BookingInquiryModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialRoom={selectedRoom}
        spaceName={selectedRoom?.name}
      />
    </div>
  );
};
