import type { BookingRecord, DisabledSlot } from '@/types';

const BOOKINGS_KEY = 'nail_shop_bookings';
const DISABLED_SLOTS_KEY = 'nail_shop_disabled_slots';
const ADVANCE_BOOKING_COUNT_KEY = 'nail_shop_advance_count';
const MAX_ADVANCE_DISCOUNT = 100;

export function getBookings(): BookingRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(BOOKINGS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: BookingRecord): void {
  if (typeof window === 'undefined') return;
  const bookings = getBookings();
  const existing = bookings.findIndex((b) => b.id === booking.id);
  if (existing >= 0) {
    bookings[existing] = booking;
  } else {
    bookings.unshift(booking);
  }
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

export function updateBookingStatus(id: string, status: BookingRecord['status']): void {
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx >= 0) {
    bookings[idx].status = status;
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }
}

export function getDisabledSlots(): DisabledSlot[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(DISABLED_SLOTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveDisabledSlots(slots: DisabledSlot[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(DISABLED_SLOTS_KEY, JSON.stringify(slots));
}

export function toggleDisabledSlot(slot: DisabledSlot): DisabledSlot[] {
  const slots = getDisabledSlots();
  const idx = slots.findIndex((s) => s.date === slot.date && s.time === slot.time);
  if (idx >= 0) {
    slots.splice(idx, 1);
  } else {
    slots.push(slot);
  }
  saveDisabledSlots(slots);
  return slots;
}

export function isSlotDisabled(date: string, time: string): boolean {
  const slots = getDisabledSlots();
  return slots.some((s) => s.date === date && (s.time === time || s.time === undefined));
}

export function isDayDisabled(date: string): boolean {
  const slots = getDisabledSlots();
  return slots.some((s) => s.date === date && s.time === undefined);
}

export function getAdvanceBookingCount(): number {
  if (typeof window === 'undefined') return 0;
  const val = localStorage.getItem(ADVANCE_BOOKING_COUNT_KEY);
  return val ? parseInt(val, 10) : 0;
}

export function incrementAdvanceBookingCount(): void {
  const count = getAdvanceBookingCount();
  localStorage.setItem(ADVANCE_BOOKING_COUNT_KEY, String(count + 1));
}

export function isEligibleForAdvanceDiscount(): boolean {
  return getAdvanceBookingCount() < MAX_ADVANCE_DISCOUNT;
}

export function getBookingById(id: string): BookingRecord | null {
  return getBookings().find((b) => b.id === id) ?? null;
}
