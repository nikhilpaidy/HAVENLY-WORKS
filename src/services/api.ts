const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:6004/api/v1';

export function getMediaUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const origin = API_BASE_URL.replace(/\/api\/v1\/?$/, '');
  return `${origin}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function formatINR(amount: number | undefined | null): string {
  const value = Number(amount || 0);
  return `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

export interface BlogSectionItem {
  heading: string;
  body: string;
  images?: string[];
  videoUrl?: string;
}

export interface BlogCategoryItem {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  isActive: boolean;
}

export interface BlogCommentItem {
  _id: string;
  blogId?: string | { _id: string; title?: string; slug?: string };
  authorName: string;
  authorEmail?: string;
  message: string;
  status?: string;
  createdAt: string;
}

export interface BlogNavLink {
  title: string;
  slug: string;
}

export interface BlogPostItem {
  _id: string;
  title: string;
  slug: string;
  categoryId?: string | null;
  category?: string;
  excerpt: string;
  content: string;
  sections?: BlogSectionItem[];
  coverImageUrl?: string;
  galleryImages?: string[];
  author: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
  categories: string[];
  tags: string[];
  keywords?: string[];
  status: string;
  readTimeMinutes: number;
  publishedAt: string;
  views?: number;
  comments?: BlogCommentItem[];
  previous?: BlogNavLink | null;
  next?: BlogNavLink | null;
  createdAt: string;
}

export interface PublicLocation {
  _id: string;
  name: string;
  slug?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  city?: string;
  state?: string;
  images?: string[];
  rating?: number;
  managerName?: string;
  managerPhone?: string;
  totalWorkspaces?: number;
  minHourlyRate?: number;
}

export interface PublicRoom {
  _id: string;
  name: string;
  code?: string;
  description?: string;
  workspaceType?: string;
  capacity: number;
  hourlyRate: number;
  dailyRate?: number;
  slotIntervalMinutes?: number;
  amenities?: string[];
  photos?: string[];
  rating?: number;
  floor?: string;
  locationId?: {
    _id: string;
    name: string;
    city?: string;
    state?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
    };
    managerName?: string;
    managerPhone?: string;
  };
}

export interface PublicWorkspaceType {
  _id: string;
  name: string;
  code: string;
  description?: string;
  capacityDefault?: number;
  hourlyRateDefault?: number;
  roomCount?: number;
}

export interface GuestBookingPayload {
  roomId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  bookingType: 'HOURLY' | 'DAY_PASS';
  startTime: string;
  endTime: string;
  attendeeCount: number;
  paymentMethod?: string;
}

export interface AvailabilitySlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  available: boolean;
  reason?: 'RESERVED' | 'MAINTENANCE' | 'CLOSED' | 'PAST' | null;
}

export interface RoomAvailabilityResponse {
  roomId: string;
  date: string;
  operatingHours: {
    open: string;
    close: string;
    isOpen: boolean;
  };
  slots: AvailabilitySlot[];
}

export const FALLBACK_SPACE_IMAGE =
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80';

export async function getPublishedBlogs(params?: {
  category?: string;
  search?: string;
}): Promise<BlogPostItem[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'ALL') query.append('category', params.category);
    if (params?.search) query.append('search', params.search);
    const res = await fetch(`${API_BASE_URL}/blogs?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch blogs');
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function getBlogCategories(): Promise<BlogCategoryItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/categories`);
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPostItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/slug/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export async function submitBlogComment(
  blogId: string,
  payload: { authorName: string; authorEmail: string; message: string }
): Promise<BlogCommentItem> {
  const res = await fetch(`${API_BASE_URL}/blogs/${encodeURIComponent(blogId)}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.message || 'Could not post comment.');
  }
  return json.data;
}

export async function getPublicLocations(): Promise<PublicLocation[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/locations/public`);
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function getPublicRooms(params?: {
  workspaceType?: string;
  locationId?: string;
  search?: string;
  minCapacity?: number;
  limit?: number;
}): Promise<PublicRoom[]> {
  try {
    const query = new URLSearchParams();
    if (params?.workspaceType && params.workspaceType !== 'ALL') {
      query.append('workspaceType', params.workspaceType);
    }
    if (params?.locationId && params.locationId !== 'ALL') {
      query.append('locationId', params.locationId);
    }
    if (params?.search) query.append('search', params.search);
    if (params?.minCapacity) query.append('minCapacity', String(params.minCapacity));
    if (params?.limit) query.append('limit', String(params.limit));
    const res = await fetch(`${API_BASE_URL}/rooms/public?${query.toString()}`);
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function getPublicWorkspaceTypes(): Promise<PublicWorkspaceType[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/workspace-types/public`);
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function submitGuestBooking(payload: GuestBookingPayload) {
  const res = await fetch(`${API_BASE_URL}/bookings/public/guest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.message || 'Could not submit reservation request.');
  }
  return json.data;
}

export async function getPublicRoomAvailability(
  roomId: string,
  date: string
): Promise<RoomAvailabilityResponse | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/availability/public/${roomId}?date=${encodeURIComponent(date)}`
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}
