import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Calendar, AlertCircle } from 'lucide-react';
import { formatINR, getPublicRooms, PublicRoom, submitGuestBooking } from '../services/api';

interface BookingInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  spaceName?: string;
  initialRoom?: PublicRoom | null;
}

export const BookingInquiryModal: React.FC<BookingInquiryModalProps> = ({
  isOpen,
  onClose,
  spaceName,
  initialRoom
}) => {
  const [rooms, setRooms] = useState<PublicRoom[]>([]);
  const [roomId, setRoomId] = useState('');
  const [bookingType, setBookingType] = useState<'DAY_PASS' | 'HOURLY'>('HOURLY');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [startHour, setStartHour] = useState('10:00');
  const [endHour, setEndHour] = useState('12:00');
  const [attendeeCount, setAttendeeCount] = useState('1');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setBookingRef(null);
    if (initialRoom?._id) {
      setRoomId(initialRoom._id);
      setRooms([initialRoom]);
    }
    getPublicRooms({ limit: 40 }).then((list) => {
      if (list.length > 0) {
        setRooms(list);
        if (!initialRoom?._id) {
          setRoomId(list[0]._id);
        }
      }
    });
  }, [isOpen, initialRoom]);

  if (!isOpen) return null;

  const selectedRoom = rooms.find((r) => r._id === roomId) || initialRoom || null;

  const computeHours = () => {
    if (bookingType === 'DAY_PASS') return 9;
    const [sh, sm] = startHour.split(':').map(Number);
    const [eh, em] = endHour.split(':').map(Number);
    return Math.max(1, (eh * 60 + em - (sh * 60 + sm)) / 60);
  };

  const estimatedTotal = selectedRoom
    ? bookingType === 'DAY_PASS'
      ? selectedRoom.dailyRate || selectedRoom.hourlyRate * 6
      : Math.round(selectedRoom.hourlyRate * computeHours())
    : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomId) {
      setError('Please select a workspace.');
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const startIso = `${date}T${bookingType === 'DAY_PASS' ? '09:00' : startHour}:00+05:30`;
      const endIso = `${date}T${bookingType === 'DAY_PASS' ? '18:00' : endHour}:00+05:30`;
      if (new Date(endIso) <= new Date(startIso)) {
        throw new Error('End time must be after start time.');
      }
      const created = await submitGuestBooking({
        roomId,
        guestName: guestName.trim(),
        guestEmail: guestEmail.trim(),
        guestPhone: guestPhone.trim(),
        bookingType,
        startTime: startIso,
        endTime: endIso,
        attendeeCount: parseInt(attendeeCount, 10) || 1,
        paymentMethod: 'UPI_QR'
      });
      setBookingRef(created?.bookingNumber || 'CONFIRMED');
    } catch (err: any) {
      setError(err?.message || 'Unable to submit booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06140E]/65 backdrop-blur-sm hw-page-enter">
      <div className="relative w-full max-w-lg rounded-[28px] bg-white dark:bg-[#0A1F16] border border-[#DCEAE3] dark:border-[#1B4030] p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008C4A] dark:text-[#34D399] inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Workspace Reservation</span>
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#091E15] dark:text-white mt-1">
              {spaceName || selectedRoom?.name || 'Book a Workspace'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full border border-[#DCEAE3] dark:border-[#1B4030] flex items-center justify-center text-[#3E594D] dark:text-[#8FA89C] hover:bg-[#F3F9F6] dark:hover:bg-[#0E2A1E] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {bookingRef ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#ECFDF5] dark:bg-[#0E2A1E] text-[#00A859] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#091E15] dark:text-white">
              Request Submitted
            </h3>
            <p className="text-sm text-[#6B8579] dark:text-[#8FA89C] max-w-xs mx-auto">
              Reference <strong className="text-[#091E15] dark:text-white">{bookingRef}</strong> has been logged. Our hub manager will call to confirm payment and access.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-7 py-2.5 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] text-white text-xs font-semibold transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {error && (
              <div className="p-3 rounded-2xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#008C4A]/40 text-[#0A3826] dark:text-[#6EE7B7] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                Workspace
              </label>
              <select
                required
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
              >
                {rooms.length === 0 && <option value="">Loading available spaces...</option>}
                {rooms.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.name} — {formatINR(r.hourlyRate)}/hr ({r.capacity} seats)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030]">
              {(['HOURLY', 'DAY_PASS'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setBookingType(type)}
                  className={`py-2 rounded-full text-xs font-semibold transition-all ${
                    bookingType === type
                      ? 'bg-[#008C4A] text-white'
                      : 'text-[#3E594D] dark:text-[#8FA89C]'
                  }`}
                >
                  {type === 'HOURLY' ? 'Hourly Slot' : 'Day Pass (9 AM – 6 PM)'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={selectedRoom?.capacity || 20}
                  value={attendeeCount}
                  onChange={(e) => setAttendeeCount(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
            </div>

            <div className={`grid grid-cols-1 ${bookingType === 'HOURLY' ? 'sm:grid-cols-3' : ''} gap-3`}>
              <div>
                <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                  Date (IST)
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                />
              </div>
              {bookingType === 'HOURLY' && (
                <>
                  <div>
                    <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                      From (IST)
                    </label>
                    <input
                      type="time"
                      value={startHour}
                      onChange={(e) => setStartHour(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#3E594D] dark:text-[#BDD4C8] mb-1.5">
                      To (IST)
                    </label>
                    <input
                      type="time"
                      value={endHour}
                      onChange={(e) => setEndHour(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] text-[#091E15] dark:text-white focus:outline-none focus:border-[#00A859]"
                    />
                  </div>
                </>
              )}
            </div>

            {selectedRoom && (
              <div className="p-4 rounded-2xl bg-[#F3F9F6] dark:bg-[#0E2A1E] border border-[#DCEAE3] dark:border-[#1B4030] flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-[#6B8579]">Estimated Total (INR)</div>
                  <div className="text-[11px] text-[#3E594D] dark:text-[#BDD4C8]">
                    {bookingType === 'DAY_PASS' ? 'Full Day Pass' : `${computeHours()} hr(s) @ ${formatINR(selectedRoom.hourlyRate)}/hr`}
                  </div>
                </div>
                <div className="font-display text-2xl font-bold text-[#008C4A] dark:text-[#34D399]">
                  {formatINR(estimatedTotal)}
                </div>
              </div>
            )}

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-[#DCEAE3] dark:border-[#1B4030] text-[#3E594D] dark:text-[#BDD4C8] font-semibold hover:bg-[#F3F9F6] dark:hover:bg-[#0E2A1E] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !roomId}
                className="px-6 py-2.5 rounded-full bg-[#0A261B] hover:bg-[#008C4A] dark:bg-[#00A859] dark:hover:bg-[#34D399] text-white dark:text-[#06140E] font-semibold transition-colors disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Confirm Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
