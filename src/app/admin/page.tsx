'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { SERVICE_PACKAGES } from '@/data/services';
import { NAIL_COLORS } from '@/data/colors';
import { NAIL_DESIGNS } from '@/data/designs';
import {
  getBookings,
  updateBookingStatus,
  getDisabledSlots,
  toggleDisabledSlot,
  getAdvanceBookingCount,
} from '@/lib/storage';
import {
  formatVND,
  formatDate,
  getAvailableTimes,
  formatDateKey,
  getMonthDates,
  isDayInPast,
} from '@/lib/utils';
import type { BookingRecord, DisabledSlot } from '@/types';

const ADMIN_PASSWORD = 'mymi2024';

// ─── Login screen ────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const { t } = useLanguage();
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('admin_auth', '1');
      }
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-rose-50 to-white px-4">
      <div className="w-full max-w-sm rounded-2xl border border-rose-100 bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <span className="text-4xl">💅</span>
          <h1 className="mt-3 text-xl font-bold text-neutral-800">{t('admin.login')}</h1>
          <p className="text-sm text-neutral-500">Mỹ Mi Nails · Admin</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-500">
              {t('admin.password')}
            </label>
            <input
              type="password"
              value={pw}
              onChange={(e) => {
                setPw(e.target.value);
                setError(false);
              }}
              placeholder="••••••••"
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all ${
                error
                  ? 'border-red-300 focus:ring-red-100'
                  : 'border-neutral-200 focus:border-rose-300 focus:ring-2 focus:ring-rose-100'
              }`}
            />
            {error && <p className="mt-1 text-xs text-red-500">Incorrect password</p>}
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-rose-400 py-3 text-sm font-bold text-white transition-all hover:bg-rose-500 active:scale-95"
          >
            {t('admin.loginBtn')}
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Status badge ─────────────────────────────────────────────
function StatusBadge({ status }: { status: BookingRecord['status'] }) {
  const colors: Record<string, string> = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-blue-100 text-blue-700',
    paid: 'bg-green-100 text-green-700',
    completed: 'bg-rose-100 text-rose-600',
    cancelled: 'bg-neutral-100 text-neutral-500',
  };
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${colors[status] ?? colors.pending}`}
    >
      {status}
    </span>
  );
}

// ─── Booking detail modal ─────────────────────────────────────
function BookingDetailModal({
  booking,
  onClose,
  onUpdate,
  lang,
}: {
  booking: BookingRecord;
  onClose: () => void;
  onUpdate: () => void;
  lang: 'en' | 'vi';
}) {
  const { t } = useLanguage();
  const pkg = SERVICE_PACKAGES.find((p) => p.id === booking.serviceType);

  const handleStatus = (status: BookingRecord['status']) => {
    updateBookingStatus(booking.id, status);
    onUpdate();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-neutral-800">Booking #{booking.id}</h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-neutral-400">Customer</p>
              <p className="font-medium">{booking.customerName}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Phone</p>
              <p className="font-medium">{booking.customerPhone}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Service</p>
              <p className="font-medium">{lang === 'vi' ? pkg?.nameVi : pkg?.name}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Status</p>
              <StatusBadge status={booking.status} />
            </div>
            <div>
              <p className="text-xs text-neutral-400">Date</p>
              <p className="font-medium">{formatDate(booking.appointmentDate, lang)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Time</p>
              <p className="font-medium">{booking.appointmentTime}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Payment</p>
              <p className="font-medium capitalize">{booking.paymentMethod}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Total</p>
              <p className="font-bold text-rose-500">{formatVND(booking.finalPrice)}</p>
            </div>
          </div>

          {/* Colors */}
          {booking.selectedColorIds.length > 0 && (
            <div>
              <p className="text-xs text-neutral-400 mb-1">Colors</p>
              <div className="flex gap-2 flex-wrap">
                {booking.selectedColorIds.map((id) => {
                  const c = NAIL_COLORS.find((cc) => cc.id === id);
                  return (
                    <span
                      key={id}
                      className="flex items-center gap-1.5 rounded-full bg-neutral-50 px-2.5 py-1 text-xs border"
                    >
                      <span
                        className="h-3 w-3 rounded-full inline-block"
                        style={{ backgroundColor: c?.hex }}
                      />
                      {lang === 'vi' ? c?.nameVi : c?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Designs */}
          {booking.selectedDesignIds.length > 0 && (
            <div>
              <p className="text-xs text-neutral-400 mb-1">Designs</p>
              <div className="flex gap-2 flex-wrap">
                {booking.selectedDesignIds.map((id) => {
                  const d = NAIL_DESIGNS.find((dd) => dd.id === id);
                  return (
                    <span key={id} className="rounded-full bg-rose-50 px-2.5 py-1 text-xs">
                      {lang === 'vi' ? d?.nameVi : d?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Discount */}
          {booking.discountApplied && (
            <p className="text-xs text-green-600">✅ 5% early bird discount applied</p>
          )}

          {/* Notes */}
          {booking.notes && (
            <div>
              <p className="text-xs text-neutral-400">Notes</p>
              <p className="text-sm text-neutral-600 bg-neutral-50 rounded-lg p-2 mt-1">
                {booking.notes}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-neutral-100 pt-4">
          {booking.status === 'pending' && (
            <button
              onClick={() => handleStatus('confirmed')}
              className="rounded-full bg-blue-400 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              {t('admin.markPaid').replace('Paid', 'Confirmed')}
            </button>
          )}
          {(booking.status === 'pending' || booking.status === 'confirmed') && (
            <button
              onClick={() => handleStatus('paid')}
              className="rounded-full bg-green-400 px-4 py-2 text-xs font-semibold text-white hover:bg-green-500"
            >
              {t('admin.markPaid')}
            </button>
          )}
          {booking.status !== 'completed' && booking.status !== 'cancelled' && (
            <button
              onClick={() => handleStatus('completed')}
              className="rounded-full bg-rose-400 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
            >
              {t('admin.markComplete')}
            </button>
          )}
          {booking.status !== 'cancelled' && (
            <button
              onClick={() => handleStatus('cancelled')}
              className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-500 hover:bg-neutral-50"
            >
              {t('admin.markCancel')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Schedule manager ─────────────────────────────────────────
function ScheduleManager({ lang }: { lang: 'en' | 'vi' }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [disabledSlots, setDisabledSlots] = useState<DisabledSlot[]>(() => getDisabledSlots());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const dates = getMonthDates(viewYear, viewMonth);
  const times = getAvailableTimes();

  const isDateDisabled = (dateKey: string) =>
    disabledSlots.some((s) => s.date === dateKey && s.time === undefined);

  const isTimeDisabled = (dateKey: string, time: string) =>
    disabledSlots.some((s) => s.date === dateKey && s.time === time);

  const toggleDay = (dateKey: string) => {
    const updated = toggleDisabledSlot({ date: dateKey });
    setDisabledSlots(updated);
  };

  const toggleTime = (dateKey: string, time: string) => {
    const updated = toggleDisabledSlot({ date: dateKey, time });
    setDisabledSlots(updated);
  };

  const MONTH_NAMES =
    lang === 'vi'
      ? [
          'Tháng 1',
          'Tháng 2',
          'Tháng 3',
          'Tháng 4',
          'Tháng 5',
          'Tháng 6',
          'Tháng 7',
          'Tháng 8',
          'Tháng 9',
          'Tháng 10',
          'Tháng 11',
          'Tháng 12',
        ]
      : [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
          'August',
          'September',
          'October',
          'November',
          'December',
        ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => {
              if (viewMonth === 0) {
                setViewYear((y) => y - 1);
                setViewMonth(11);
              } else setViewMonth((m) => m - 1);
            }}
            className="rounded-full p-2 text-rose-400 hover:bg-rose-50"
          >
            ←
          </button>
          <h3 className="font-bold text-neutral-700">
            {MONTH_NAMES[viewMonth]} {viewYear}
          </h3>
          <button
            onClick={() => {
              if (viewMonth === 11) {
                setViewYear((y) => y + 1);
                setViewMonth(0);
              } else setViewMonth((m) => m + 1);
            }}
            className="rounded-full p-2 text-rose-400 hover:bg-rose-50"
          >
            →
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i} className="text-center text-xs font-semibold text-neutral-400 py-1">
              {d}
            </span>
          ))}
          {dates.map((date, idx) => {
            const key = formatDateKey(date);
            const isCurrentMonth = date.getMonth() === viewMonth;
            const isPast = isDayInPast(key);
            const disabled = isDateDisabled(key);
            const isSelected = selectedDate === key;
            return (
              <button
                key={idx}
                onClick={() => {
                  if (isCurrentMonth && !isPast) {
                    setSelectedDate(key);
                  }
                }}
                disabled={!isCurrentMonth || isPast}
                className={`aspect-square rounded-lg text-xs font-medium transition-all relative ${
                  !isCurrentMonth
                    ? 'text-neutral-200 cursor-default'
                    : isPast
                      ? 'text-neutral-300 cursor-not-allowed'
                      : isSelected
                        ? 'bg-rose-400 text-white shadow'
                        : disabled
                          ? 'bg-red-100 text-red-400 cursor-pointer hover:bg-red-200'
                          : 'text-neutral-700 hover:bg-rose-50 cursor-pointer'
                }`}
              >
                {date.getDate()}
                {disabled && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-red-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-neutral-700">{selectedDate}</h3>
            <button
              onClick={() => toggleDay(selectedDate)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                isDateDisabled(selectedDate)
                  ? 'bg-green-400 text-white hover:bg-green-500'
                  : 'bg-red-400 text-white hover:bg-red-500'
              }`}
            >
              {isDateDisabled(selectedDate) ? '✅ Enable Day' : '🚫 Disable Entire Day'}
            </button>
          </div>
          {!isDateDisabled(selectedDate) && (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {times.map((time) => (
                <button
                  key={time}
                  onClick={() => toggleTime(selectedDate, time)}
                  className={`rounded-xl py-2 text-xs font-medium transition-all ${
                    isTimeDisabled(selectedDate, time)
                      ? 'bg-red-100 text-red-500 line-through hover:bg-red-200'
                      : 'bg-neutral-50 text-neutral-600 hover:bg-rose-50 hover:text-rose-500'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Stats cards ──────────────────────────────────────────────
function StatsCards({ bookings }: { bookings: BookingRecord[] }) {
  const { t } = useLanguage();
  const todayKey = formatDateKey(new Date());
  const todayBookings = bookings.filter((b) => b.appointmentDate === todayKey);
  const totalRevenue = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.finalPrice, 0);
  const pending = bookings.filter((b) => b.status === 'pending').length;
  const advanceCount = getAdvanceBookingCount();

  const stats = [
    {
      label: t('admin.totalBookings'),
      value: bookings.length,
      icon: '📋',
      color: 'bg-rose-50 text-rose-600',
    },
    {
      label: t('admin.todayBookings'),
      value: todayBookings.length,
      icon: '📅',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: t('admin.revenue'),
      value: formatVND(totalRevenue),
      icon: '💰',
      color: 'bg-green-50 text-green-600',
    },
    { label: t('admin.pending'), value: pending, icon: '⏳', color: 'bg-amber-50 text-amber-600' },
    {
      label: 'Online Paid (Early Bird)',
      value: `${advanceCount} / 100`,
      icon: '🎉',
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {stats.map((s) => (
        <div key={s.label} className={`rounded-2xl ${s.color} p-4`}>
          <div className="text-2xl">{s.icon}</div>
          <div className="mt-2 text-2xl font-bold">{s.value}</div>
          <div className="mt-0.5 text-xs opacity-80">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Main admin dashboard ─────────────────────────────────────
export default function AdminPage() {
  const { t, lang } = useLanguage();
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('admin_auth') === '1';
    }
    return false;
  });
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [activeTab, setActiveTab] = useState<'bookings' | 'schedule'>('bookings');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);

  const loadBookings = useCallback(() => {
    setBookings(getBookings());
  }, []);

  // Load bookings when login state changes - intentional data sync
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (isLoggedIn) loadBookings();
  }, [isLoggedIn, loadBookings]);

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  const filtered = bookings.filter((b) => {
    const matchesSearch =
      !search ||
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.customerPhone.includes(search) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const STATUS_OPTIONS = ['all', 'pending', 'confirmed', 'paid', 'completed', 'cancelled'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-white">
      {/* Admin header */}
      <header className="sticky top-0 z-40 border-b border-rose-100 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">💅</span>
            <div>
              <h1 className="text-base font-bold text-rose-500">Mỹ Mi Nails</h1>
              <p className="text-xs text-neutral-400">{t('admin.title')}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-full border border-rose-200 px-4 py-1.5 text-xs font-medium text-rose-400 hover:bg-rose-50 transition-colors"
          >
            {t('admin.logout')}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
        <StatsCards bookings={bookings} />

        {/* Tabs */}
        <div className="flex gap-1 rounded-xl bg-neutral-100 p-1 w-fit">
          {(['bookings', 'schedule'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-white text-rose-500 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-700'
              }`}
            >
              {tab === 'bookings' ? `📋 ${t('admin.bookings')}` : `📅 ${t('admin.schedule')}`}
            </button>
          ))}
        </div>

        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('admin.search')}
                className="w-full max-w-xs rounded-xl border border-neutral-200 px-4 py-2 text-sm outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-neutral-200 px-4 py-2 text-sm outline-none focus:border-rose-300 bg-white"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s === 'all' ? t('admin.allStatus') : s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Bookings table */}
            {filtered.length === 0 ? (
              <div className="rounded-2xl bg-white border border-neutral-100 p-12 text-center text-neutral-400 shadow-sm">
                {t('admin.noBookings')}
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-rose-100 bg-rose-50">
                      <tr>
                        {[
                          'ID',
                          'Customer',
                          'Date & Time',
                          'Service',
                          'Payment',
                          'Total',
                          'Status',
                          '',
                        ].map((h) => (
                          <th
                            key={h}
                            className="px-4 py-3 text-left text-xs font-semibold text-neutral-500"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-50">
                      {filtered.map((b) => {
                        const pkg = SERVICE_PACKAGES.find((p) => p.id === b.serviceType);
                        return (
                          <tr key={b.id} className="hover:bg-rose-50/50 transition-colors">
                            <td className="px-4 py-3 font-mono text-xs text-neutral-400">
                              {b.id.slice(-8)}
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-medium text-neutral-800">{b.customerName}</p>
                              <p className="text-xs text-neutral-400">{b.customerPhone}</p>
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-medium text-neutral-700">{b.appointmentDate}</p>
                              <p className="text-xs text-rose-500">{b.appointmentTime}</p>
                            </td>
                            <td className="px-4 py-3 text-neutral-600">
                              {lang === 'vi' ? pkg?.nameVi : pkg?.name}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`rounded-full px-2.5 py-1 text-xs ${
                                  b.paymentMethod === 'now'
                                    ? 'bg-green-50 text-green-600'
                                    : 'bg-neutral-50 text-neutral-500'
                                }`}
                              >
                                {b.paymentMethod === 'now' ? '🏦 Online' : '🏪 In-store'}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-bold text-rose-500">
                              {formatVND(b.finalPrice)}
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge status={b.status} />
                            </td>
                            <td className="px-4 py-3">
                              <button
                                onClick={() => setSelectedBooking(b)}
                                className="rounded-lg border border-rose-200 px-3 py-1 text-xs text-rose-500 hover:bg-rose-50 transition-colors"
                              >
                                {t('admin.details')}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'schedule' && <ScheduleManager lang={lang} />}
      </main>

      {/* Booking detail modal */}
      {selectedBooking && (
        <BookingDetailModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onUpdate={loadBookings}
          lang={lang}
        />
      )}
    </div>
  );
}
