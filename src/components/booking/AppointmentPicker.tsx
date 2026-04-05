'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import {
  getAvailableTimes,
  formatDateKey,
  getMonthDates,
  formatDate,
  isDayInPast,
} from '@/lib/utils';
import { isDayDisabled, isSlotDisabled } from '@/lib/storage';

const MONTH_NAMES_EN = [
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
const MONTH_NAMES_VI = [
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
];
const DAY_LABELS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_LABELS_VI = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export default function AppointmentPicker({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { t, lang } = useLanguage();
  const { state, dispatch } = useBooking();

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [form, setForm] = useState({
    name: state.customerName,
    phone: state.customerPhone,
    email: state.customerEmail,
    notes: state.notes,
  });

  const dates = getMonthDates(viewYear, viewMonth);
  const times = getAvailableTimes();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else setViewMonth((m) => m + 1);
  };

  const handleDateSelect = (date: Date) => {
    const key = formatDateKey(date);
    if (isDayInPast(key)) return;
    if (isDayDisabled(key)) return;
    dispatch({ type: 'SET_APPOINTMENT', date: key, time: state.appointmentTime ?? '' });
  };

  const handleTimeSelect = (time: string) => {
    if (!state.appointmentDate) return;
    if (isSlotDisabled(state.appointmentDate, time)) return;
    dispatch({ type: 'SET_APPOINTMENT', date: state.appointmentDate!, time });
  };

  const handleFormChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveInfo = () => {
    dispatch({
      type: 'SET_CUSTOMER_INFO',
      name: form.name,
      phone: form.phone,
      email: form.email,
      notes: form.notes,
    });
  };

  const canProceed =
    state.appointmentDate &&
    state.appointmentTime &&
    form.name.trim().length > 0 &&
    form.phone.trim().length > 0;

  const handleNext = () => {
    handleSaveInfo();
    onNext();
  };

  const monthName =
    lang === 'vi'
      ? `${MONTH_NAMES_VI[viewMonth]} ${viewYear}`
      : `${MONTH_NAMES_EN[viewMonth]} ${viewYear}`;

  const dayLabels = lang === 'vi' ? DAY_LABELS_VI : DAY_LABELS_EN;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neutral-800">{t('apt.title')}</h2>
        <p className="mt-1 text-sm text-neutral-500">{t('apt.subtitle')}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Calendar */}
        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-neutral-600">{t('apt.selectDate')}</h3>

          {/* Month nav */}
          <div className="mb-4 flex items-center justify-between">
            <button
              onClick={prevMonth}
              className="rounded-full p-1.5 text-rose-400 hover:bg-rose-50 transition-colors"
            >
              ←
            </button>
            <span className="text-sm font-bold text-neutral-700">{monthName}</span>
            <button
              onClick={nextMonth}
              className="rounded-full p-1.5 text-rose-400 hover:bg-rose-50 transition-colors"
            >
              →
            </button>
          </div>

          {/* Day labels */}
          <div className="mb-2 grid grid-cols-7 text-center">
            {dayLabels.map((d) => (
              <span key={d} className="text-[10px] font-semibold text-neutral-400">
                {d}
              </span>
            ))}
          </div>

          {/* Date grid */}
          <div className="grid grid-cols-7 gap-0.5">
            {dates.map((date, idx) => {
              const key = formatDateKey(date);
              const isCurrentMonth = date.getMonth() === viewMonth;
              const isPast = isDayInPast(key);
              const isDisabled = isDayDisabled(key);
              const isSelected = state.appointmentDate === key;
              const isToday = formatDateKey(today) === key;
              const disabled = isPast || isDisabled || !isCurrentMonth;

              return (
                <button
                  key={idx}
                  onClick={() => !disabled && handleDateSelect(date)}
                  disabled={disabled}
                  className={`aspect-square rounded-lg text-xs font-medium transition-all ${
                    !isCurrentMonth
                      ? 'text-neutral-200 cursor-default'
                      : isSelected
                        ? 'bg-rose-400 text-white shadow-md'
                        : isToday
                          ? 'bg-rose-50 text-rose-500 font-bold ring-1 ring-rose-300'
                          : disabled
                            ? 'bg-neutral-50 text-neutral-300 cursor-not-allowed line-through'
                            : 'text-neutral-700 hover:bg-rose-50 hover:text-rose-500'
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time slots */}
        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-neutral-600">{t('apt.selectTime')}</h3>

          {!state.appointmentDate ? (
            <p className="text-sm text-neutral-400">← Select a date first</p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {times.map((time) => {
                const disabled = isSlotDisabled(state.appointmentDate!, time);
                const isSelected = state.appointmentTime === time;

                return (
                  <button
                    key={time}
                    onClick={() => !disabled && handleTimeSelect(time)}
                    disabled={disabled}
                    className={`rounded-xl py-2 text-sm font-medium transition-all ${
                      isSelected
                        ? 'bg-rose-400 text-white shadow-md'
                        : disabled
                          ? 'bg-neutral-50 text-neutral-300 cursor-not-allowed line-through'
                          : 'bg-neutral-50 text-neutral-700 hover:bg-rose-50 hover:text-rose-500'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          )}

          {state.appointmentDate && state.appointmentTime && (
            <div className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm">
              <p className="font-semibold text-rose-500">
                📅 {formatDate(state.appointmentDate, lang)} — {state.appointmentTime}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Customer info */}
      <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold text-neutral-600">{t('apt.yourInfo')}</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-500">
              {t('apt.name')} <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleFormChange('name', e.target.value)}
              placeholder={t('apt.namePlaceholder')}
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-500">
              {t('apt.phone')} <span className="text-rose-400">*</span>
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => handleFormChange('phone', e.target.value)}
              placeholder={t('apt.phonePlaceholder')}
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-500">
              {t('apt.email')}
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleFormChange('email', e.target.value)}
              placeholder={t('apt.emailPlaceholder')}
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-500">
              {t('apt.notes')}
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => handleFormChange('notes', e.target.value)}
              placeholder={t('apt.notesPlaceholder')}
              rows={3}
              className="w-full resize-none rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-2">
        <button
          onClick={onBack}
          className="rounded-full border border-rose-200 px-6 py-2.5 text-sm font-semibold text-rose-400 transition-all hover:bg-rose-50"
        >
          ← {t('btn.back')}
        </button>
        <button
          onClick={handleNext}
          disabled={!canProceed}
          className={`rounded-full px-8 py-2.5 text-sm font-semibold text-white transition-all ${
            canProceed
              ? 'bg-rose-400 shadow-md hover:bg-rose-500 active:scale-95'
              : 'cursor-not-allowed bg-neutral-300'
          }`}
        >
          {t('btn.next')} →
        </button>
      </div>
    </div>
  );
}
