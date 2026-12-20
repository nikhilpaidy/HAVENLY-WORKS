import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import {
  AvailabilitySlot,
  FALLBACK_SPACE_IMAGE,
  formatINR,
  getMediaUrl,
  getPublicLocations,
  getPublicRoomAvailability,
  getPublicRooms,
  PublicLocation,
  PublicRoom
} from '../services/api';
import { BookingInquiryModal } from './BookingInquiryModal';

function formatSlotTimeIST(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  } catch {
    return iso;
  }
}

export const InteractiveScheduler: React.FC = () => {
  const [locations, setLocations] = useState<PublicLocation[]>([]);
  const [selectedLocId, setSelectedLocId] = useState<string>('');
  const [rooms, setRooms] = useState<PublicRoom[]>([]);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingLocations, setLoadingLocations] = useState(true);
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setLoadingLocations(true);
    getPublicLocations()
      .then((locs) => {
        setLocations(locs);
        if (locs.length > 0) {
          setSelectedLocId(locs[0]._id);
        }
      })
      .finally(() => setLoadingLocations(false));
  }, []);

  useEffect(() => {
    if (!selectedLocId) return;
    setLoadingRooms(true);
    getPublicRooms({ locationId: selectedLocId, limit: 6 })
      .then((rms) => {
        setRooms(rms);
        setSelectedRoomId(rms[0]?._id || '');
      })
      .finally(() => setLoadingRooms(false));
  }, [selectedLocId]);

  useEffect(() => {
    if (!selectedRoomId || !selectedDate) {
      setSlots([]);
      return;
    }
    setLoadingSlots(true);
    getPublicRoomAvailability(selectedRoomId, selectedDate)
      .then((res) => setSlots(res?.slots || []))
      .finally(() => setLoadingSlots(false));
  }, [selectedRoomId, selectedDate]);

  const selectedRoom = rooms.find((r) => r._id === selectedRoomId) || null;
  const selectedLocation = locations.find((l) => l._id === selectedLocId) || null;
  const availableCount = slots.filter((s) => s.isAvailable).length;
  const reservedCount = slots.filter((s) => !s.isAvailable && s.reason === 'RESERVED').length;
  const visibleSlots = slots.slice(0, 16);

  return (
    <div className="rounded-[28px] bg-[#F3F9F6] dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008C4A] dark:text-[#34D399]">
            Live Hub Availability
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#091E15] dark:text-white mt-1">
            Check Real-Time Slots & Book
          </h3>
        </div>
        <Link
          to="/meeting-rooms"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008C4A] dark:text-[#34D399] hover:underline"
        >
          <span>View All Workspaces</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {loadingLocations ? (
        <div className="h-56 rounded-2xl bg-white dark:bg-[#0E2A1E] animate-pulse" />
      ) : locations.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] p-10 text-center text-sm text-[#6B8579]">
          Connect the live backend API to browse active hubs and real-time room availability.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B8579] mb-1.5">
                  Coworking Hub
                </label>
                <select
                  value={selectedLocId}
                  onChange={(e) => setSelectedLocId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                >
                  {locations.map((loc) => (
                    <option key={loc._id} value={loc._id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B8579] mb-1.5">
                  Date (IST)
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-sm text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B8579] mb-2">
                Select Workspace
              </label>
              {loadingRooms ? (
                <div className="h-24 rounded-2xl bg-white dark:bg-[#0E2A1E] animate-pulse" />
              ) : rooms.length === 0 ? (
                <div className="p-4 rounded-xl bg-white dark:bg-[#0E2A1E] text-xs text-[#6B8579]">
                  No rooms configured for this hub yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {rooms.slice(0, 4).map((room) => {
                    const active = room._id === selectedRoomId;
                    return (
                      <button
                        key={room._id}
                        type="button"
                        onClick={() => setSelectedRoomId(room._id)}
                        className={`text-left p-3.5 rounded-2xl border transition-all duration-200 ${
                          active
                            ? 'bg-[#008C4A] border-[#008C4A] text-white'
                            : 'bg-white dark:bg-[#0E2A1E] border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white hover:border-[#00A859]'
                        }`}
                      >
                        <div className="text-sm font-semibold truncate">{room.name}</div>
                        <div className={`mt-1 flex items-center justify-between text-xs ${active ? 'text-white/85' : 'text-[#6B8579]'}`}>
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" /> {room.capacity} seats
                          </span>
                          <span className="font-semibold">{formatINR(room.hourlyRate)}/hr</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-[#6B8579]">
                  Live Slots (IST)
                </label>
                {slots.length > 0 && (
                  <span className="text-[11px] font-medium text-[#008C4A] dark:text-[#6EE7B7]">
                    {availableCount} open • {reservedCount} booked
                  </span>
                )}
              </div>
              {loadingSlots ? (
                <div className="h-20 rounded-xl bg-white dark:bg-[#0E2A1E] animate-pulse" />
              ) : visibleSlots.length === 0 ? (
                <div className="p-4 rounded-xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-xs text-[#6B8579]">
                  No operating slots returned for this date.
                </div>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {visibleSlots.map((slot) => (
                    <div
                      key={slot.startTime}
                      className={`py-2 px-1 text-center text-[11px] font-medium rounded-lg border ${
                        slot.isAvailable
                          ? 'bg-white dark:bg-[#0E2A1E] border-[#00A859]/40 text-[#091E15] dark:text-[#ECFDF5]'
                          : 'bg-[#E8F4EE]/60 dark:bg-[#06140E] border-[#DCEAE3] dark:border-[#1B4030] text-[#8FA89C] line-through'
                      }`}
                    >
                      {formatSlotTimeIST(slot.startTime)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] overflow-hidden flex flex-col">
            <div className="h-44 w-full bg-[#E8F4EE] dark:bg-[#06140E] overflow-hidden">
              <img
                src={selectedRoom?.photos?.[0] ? getMediaUrl(selectedRoom.photos[0]) : FALLBACK_SPACE_IMAGE}
                alt={selectedRoom?.name || selectedLocation?.name || 'Workspace'}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== FALLBACK_SPACE_IMAGE) {
                    img.src = FALLBACK_SPACE_IMAGE;
                  }
                }}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="text-lg font-display font-semibold text-[#091E15] dark:text-white">
                  {selectedRoom?.name || 'Select a workspace'}
                </div>
                {selectedLocation && (
                  <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#6B8579] dark:text-[#8FA89C]">
                    <MapPin className="w-3.5 h-3.5 text-[#008C4A]" />
                    <span>{selectedLocation.name}</span>
                  </div>
                )}
                {selectedRoom && (
                  <div className="mt-3 flex items-center justify-between text-xs border-t border-[#DCEAE3] dark:border-[#1B4030] pt-3">
                    <span className="inline-flex items-center gap-1 text-[#3E594D] dark:text-[#BDD4C8]">
                      <Calendar className="w-3.5 h-3.5 text-[#008C4A]" />
                      {selectedDate}
                    </span>
                    <span className="font-display text-xl font-bold text-[#008C4A] dark:text-[#34D399]">
                      {formatINR(selectedRoom.hourlyRate)}
                      <span className="text-xs font-normal text-[#6B8579]">/hr</span>
                    </span>
                  </div>
                )}
              </div>
              <button
                type="button"
                disabled={!selectedRoom}
                onClick={() => setModalOpen(true)}
                className="w-full py-2.5 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] dark:hover:bg-[#34D399] text-white dark:text-[#06140E] text-xs font-semibold transition-colors disabled:opacity-50"
              >
                Reserve This Space
              </button>
            </div>
          </div>
        </div>
      )}

      <BookingInquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialRoom={selectedRoom}
        spaceName={selectedRoom?.name}
      />
    </div>
  );
};
