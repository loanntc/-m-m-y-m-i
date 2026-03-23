'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { SERVICE_PACKAGES } from '@/data/services';
import { formatVND, formatDate } from '@/lib/utils';

export default function BookingConfirmation() {
  const { t, lang } = useLanguage();
  const { state, dispatch } = useBooking();
  const pkg = SERVICE_PACKAGES.find((p) => p.id === state.serviceType);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-center">
      {/* Success icon */}
      <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-rose-50 text-5xl shadow-inner">
        💅
      </div>

      <h2 className="text-3xl font-bold text-neutral-800">{t('confirm.title')}</h2>
      <p className="mt-2 text-neutral-500">{t('confirm.subtitle')}</p>

      {/* Booking details card */}
      <div className="mt-8 rounded-2xl border border-rose-100 bg-white p-6 text-left shadow-md">
        <div className="space-y-4">
          {/* Booking ID */}
          <div className="flex items-center justify-between rounded-xl bg-rose-50 px-4 py-3">
            <span className="text-sm text-neutral-500">{t('confirm.bookingId')}</span>
            <span className="font-bold text-rose-500 tracking-wider">{state.bookingId}</span>
          </div>

          {/* Service */}
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">{t('confirm.service')}</span>
            <span className="font-semibold text-neutral-800">
              {lang === 'vi' ? pkg?.nameVi : pkg?.name}
            </span>
          </div>

          {/* Date & Time */}
          {state.appointmentDate && state.appointmentTime && (
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">{t('confirm.date')}</span>
              <span className="font-semibold text-neutral-800 text-right">
                {formatDate(state.appointmentDate, lang)}
                <br />
                <span className="text-rose-500">{state.appointmentTime}</span>
              </span>
            </div>
          )}

          {/* Customer */}
          {state.customerName && (
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Name</span>
              <span className="font-semibold text-neutral-800">{state.customerName}</span>
            </div>
          )}

          {/* Payment */}
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">{t('confirm.payment')}</span>
            <span className="font-semibold text-neutral-800">
              {state.paymentMethod === 'now' ? t('confirm.payNow') : t('confirm.payStore')}
            </span>
          </div>

          {/* Total */}
          <div className="flex justify-between border-t border-rose-100 pt-3 text-base font-bold">
            <span className="text-neutral-700">{t('confirm.total')}</span>
            <span className="text-rose-500">{formatVND(state.finalPrice)}</span>
          </div>
        </div>
      </div>

      {/* Reminder */}
      <div className="mt-6 rounded-xl bg-amber-50 border border-amber-100 px-4 py-3 text-sm text-amber-700">
        ⏰ {t('confirm.reminder')}
      </div>

      {/* Address */}
      <div className="mt-4 rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-neutral-600">
        📍 {t('confirm.address')}: {t('footer.address')}
        <br />
        📞 {t('footer.phone')}
        <br />
        🕐 {t('footer.hours')}
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          className="rounded-full bg-rose-400 px-8 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-rose-500"
        >
          💅 {t('confirm.newBooking')}
        </button>
        <Link
          href="/"
          className="rounded-full border border-rose-200 px-8 py-3 text-sm font-semibold text-rose-400 transition-all hover:bg-rose-50"
        >
          🏠 {t('confirm.goHome')}
        </Link>
      </div>
    </div>
  );
}
