import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, MapPin, Search, Users } from 'lucide-react';
import {
  FALLBACK_SPACE_IMAGE,
  formatINR,
  getMediaUrl,
  getPublicLocations,
  getPublicRooms,
  getPublicWorkspaceTypes,
  PublicLocation,
  PublicRoom,
  PublicWorkspaceType
} from '../services/api';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { BookingInquiryModal } from '../components/BookingInquiryModal';

export const MeetingRoomsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [rooms, setRooms] = useState<PublicRoom[]>([]);
  const [locations, setLocations] = useState<PublicLocation[]>([]);
  const [types, setTypes] = useState<PublicWorkspaceType[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedType, setSelectedType] = useState(searchParams.get('workspaceType') || 'ALL');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('locationId') || 'ALL');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedRoom, setSelectedRoom] = useState<PublicRoom | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    Promise.all([getPublicLocations(), getPublicWorkspaceTypes()]).then(([locs, tps]) => {
      setLocations(locs);
      setTypes(tps);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    getPublicRooms({
      workspaceType: selectedType,
      locationId: selectedLocation,
      search: search.trim() || undefined,
      limit: 60
    })
      .then(setRooms)
      .finally(() => setLoading(false));
  }, [selectedType, selectedLocation, search]);

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'ALL') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="pb-16">
      <PageHero
        titleTop="Work in"
        titleBottom="Workspaces"
        eyebrow="Live Inventory & Booking"
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Modern meeting room inside HavenlyWork"
        subtitle="Browse live meeting rooms, boardrooms, private offices, and flexible desks across every active HavenlyWork hub — priced transparently in rupees."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-[22px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-3.5 sm:p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6B8579] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                updateFilter('search', e.target.value);
              }}
              placeholder="Search rooms, cabins, or desks..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white placeholder:text-[#6B8579] focus:outline-none focus:border-[#00A859]"
            />
          </div>

          <select
            value={selectedLocation}
            onChange={(e) => {
              setSelectedLocation(e.target.value);
              updateFilter('locationId', e.target.value);
            }}
            className="px-4 py-2.5 rounded-full bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
          >
            <option value="ALL">All Hubs</option>
            {locations.map((loc) => (
              <option key={loc._id} value={loc._id}>
                {loc.name}
              </option>
            ))}
          </select>

          <select
            value={selectedType}
            onChange={(e) => {
              setSelectedType(e.target.value);
              updateFilter('workspaceType', e.target.value);
            }}
            className="px-4 py-2.5 rounded-full bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
          >
            <option value="ALL">All Workspace Types</option>
            {types.map((t) => (
              <option key={t._id} value={t.code}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="rounded-[22px] h-[340px] bg-[#F3F9F6] dark:bg-[#0A1F16] animate-pulse" />
            ))}
          </div>
        ) : rooms.length === 0 ? (
          <div className="rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] py-20 text-center px-6">
            <h3 className="font-display text-xl font-semibold text-[#091E15] dark:text-white">
              No workspaces matched your filter
            </h3>
            <p className="text-sm text-[#6B8579] mt-2">
              Try clearing your search or switching to all hubs and workspace types.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedType('ALL');
                setSelectedLocation('ALL');
                setSearchParams({}, { replace: true });
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#0A261B] text-white text-xs font-semibold hover:bg-[#008C4A] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room, idx) => (
              <Reveal key={room._id} delay={(idx % 3) * 50} variant="scale">
                <article className="group h-full flex flex-col rounded-[22px] overflow-hidden bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] hw-card">
                  <div
                    onClick={() => {
                      setSelectedRoom(room);
                      setModalOpen(true);
                    }}
                    className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#E8F4EE] dark:bg-[#0E2A1E] cursor-pointer hw-img-zoom"
                  >
                    <img
                      src={room.photos?.[0] ? getMediaUrl(room.photos[0]) : FALLBACK_SPACE_IMAGE}
                      alt={room.name}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== FALLBACK_SPACE_IMAGE) {
                          img.src = FALLBACK_SPACE_IMAGE;
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061F15]/45 via-transparent to-transparent" />
                    <div className="hw-bubble-pill absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-20 h-20 rounded-full bg-[#0A261B]/80 backdrop-blur-md border border-white/25 text-white flex flex-col items-center justify-center text-center text-[10px] font-semibold leading-tight">
                        <span>View</span>
                        <span>Available</span>
                        <span>Dates</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-[#091E15] dark:text-white group-hover:text-[#008C4A] dark:group-hover:text-[#34D399] transition-colors line-clamp-1">
                          {room.name}
                        </h3>
                        <button
                          onClick={() => {
                            setSelectedRoom(room);
                            setModalOpen(true);
                          }}
                          aria-label={`Book ${room.name}`}
                          className="w-7 h-7 rounded-full bg-[#0A261B] group-hover:bg-[#00A859] dark:bg-[#00A859] text-white dark:text-[#06140E] flex items-center justify-center shrink-0 transition-colors"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-[#6B8579] dark:text-[#8FA89C] line-clamp-2 leading-relaxed">
                        {room.description || 'Modern furnished workspace with high-speed WiFi and hub manager support.'}
                      </p>
                      {room.locationId?.name && (
                        <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-[#3E594D] dark:text-[#BDD4C8]">
                          <MapPin className="w-3 h-3 text-[#008C4A] shrink-0" />
                          <span className="line-clamp-1">{room.locationId.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#DCEAE3] dark:border-[#1B4030] flex items-center justify-between gap-3">
                      <div className="text-[11px] text-[#6B8579] dark:text-[#8FA89C] space-y-0.5">
                        <div className="inline-flex items-center gap-1 font-medium text-[#091E15] dark:text-white">
                          <Users className="w-3 h-3 text-[#008C4A]" />
                          <span>{room.capacity} {room.capacity === 1 ? 'Seat' : 'Seats'}</span>
                        </div>
                        <div>
                          <strong className="text-[#008C4A] dark:text-[#34D399] font-semibold">
                            {formatINR(room.hourlyRate)}
                          </strong> / hr
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedRoom(room);
                          setModalOpen(true);
                        }}
                        className="px-4 py-2 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] dark:hover:bg-[#34D399] text-white dark:text-[#06140E] text-[11px] font-semibold transition-all duration-300"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <BookingInquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialRoom={selectedRoom}
        spaceName={selectedRoom?.name}
      />
    </div>
  );
};
