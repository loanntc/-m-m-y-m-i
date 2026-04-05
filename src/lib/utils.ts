import type { BookingState } from '@/types';
import { SERVICE_PACKAGES } from '@/data/services';
import type { SelectedAdditionalService } from '@/types';
import { ADDITIONAL_SERVICES } from '@/data/services';

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function generateBookingId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `NAIL-${timestamp}-${random}`;
}

export function generateTransferReference(bookingId: string): string {
  return `THANHTOAN ${bookingId}`;
}

export function calculateAdditionalPrice(
  selectedAdditionalServices: SelectedAdditionalService[]
): number {
  return selectedAdditionalServices.reduce((total, selected) => {
    const service = ADDITIONAL_SERVICES.find((s) => s.id === selected.serviceId);
    if (!service) return total;
    return total + selected.estimatedCost;
  }, 0);
}

export function calculateTotalPrice(state: BookingState): {
  basePrice: number;
  additionalPrice: number;
  totalPrice: number;
  finalPrice: number;
} {
  const pkg = SERVICE_PACKAGES.find((p) => p.id === state.serviceType);
  const basePrice = pkg?.price ?? 0;
  const additionalPrice = calculateAdditionalPrice(state.selectedAdditionalServices);
  const totalPrice = basePrice + additionalPrice;
  const discountAmount = state.discountApplied
    ? Math.round(totalPrice * (state.discountPercent / 100))
    : 0;
  const finalPrice = totalPrice - discountAmount;
  return { basePrice, additionalPrice, totalPrice, finalPrice };
}

export function getAvailableTimes(): string[] {
  return [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
  ];
}

export function formatDate(dateStr: string, lang: 'en' | 'vi'): string {
  const date = new Date(dateStr);
  if (lang === 'vi') {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function isDayInPast(dateStr: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr);
  return date < today;
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function formatDateKey(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function getMonthDates(year: number, month: number): Date[] {
  const dates: Date[] = [];
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPad = firstDay.getDay(); // 0=Sun

  // Pad start
  for (let i = startPad - 1; i >= 0; i--) {
    dates.push(new Date(year, month, -i));
  }
  // Fill month
  for (let d = 1; d <= lastDay.getDate(); d++) {
    dates.push(new Date(year, month, d));
  }
  // Pad end to make rows complete
  const remaining = 42 - dates.length;
  for (let i = 1; i <= remaining; i++) {
    dates.push(new Date(year, month + 1, i));
  }
  return dates;
}

export const BANK_ACCOUNTS = [
  {
    id: 'vcb',
    name: 'Vietcombank',
    nameVi: 'Vietcombank',
    accountNumber: '1234567890',
    accountName: 'NGUYEN THI HOA',
    logo: '🏦',
    deepLink: 'vcb://',
  },
  {
    id: 'tcb',
    name: 'Techcombank',
    nameVi: 'Techcombank',
    accountNumber: '19034567890',
    accountName: 'NGUYEN THI HOA',
    logo: '🏦',
    deepLink: 'tcb://',
  },
  {
    id: 'mb',
    name: 'MB Bank',
    nameVi: 'MB Bank',
    accountNumber: '0987654321',
    accountName: 'NGUYEN THI HOA',
    logo: '🏦',
    deepLink: 'mb://',
  },
  {
    id: 'vpbank',
    name: 'VPBank',
    nameVi: 'VPBank',
    accountNumber: '1357924680',
    accountName: 'NGUYEN THI HOA',
    logo: '🏦',
    deepLink: 'vpbank://',
  },
];
