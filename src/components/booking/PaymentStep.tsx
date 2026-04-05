'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { SERVICE_PACKAGES } from '@/data/services';
import { NAIL_COLORS } from '@/data/colors';
import { NAIL_DESIGNS } from '@/data/designs';
import {
  formatVND,
  formatDate,
  BANK_ACCOUNTS,
  generateBookingId,
  generateTransferReference,
} from '@/lib/utils';
import { saveBooking, incrementAdvanceBookingCount, getAdvanceBookingCount } from '@/lib/storage';
import type { BookingRecord } from '@/types';

const MAX_ADVANCE_DISCOUNT = 100;

function OrderSummary() {
  const { t, lang } = useLanguage();
  const { state } = useBooking();
  const pkg = SERVICE_PACKAGES.find((p) => p.id === state.serviceType);

  return (
    <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-bold text-neutral-700">{t('pay.summary')}</h3>
      <div className="space-y-2 text-sm">
        {/* Service */}
        <div className="flex justify-between">
          <span className="text-neutral-500">{t('pay.basePrice')}</span>
          <span className="font-medium">
            {lang === 'vi' ? pkg?.nameVi : pkg?.name} — {formatVND(state.basePrice)}
          </span>
        </div>
        {/* Colors */}
        {state.selectedColorIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-neutral-400">Colors:</span>
            {state.selectedColorIds.map((id) => {
              const c = NAIL_COLORS.find((cc) => cc.id === id);
              return (
                <span
                  key={id}
                  className="flex items-center gap-1 rounded-full bg-neutral-50 px-2 py-0.5 text-xs"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full inline-block"
                    style={{ backgroundColor: c?.hex }}
                  />
                  {lang === 'vi' ? c?.nameVi : c?.name}
                </span>
              );
            })}
          </div>
        )}
        {/* Designs */}
        {state.selectedDesignIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-neutral-400">Designs:</span>
            {state.selectedDesignIds.map((id) => {
              const d = NAIL_DESIGNS.find((dd) => dd.id === id);
              return (
                <span key={id} className="rounded-full bg-neutral-50 px-2 py-0.5 text-xs">
                  {lang === 'vi' ? d?.nameVi : d?.name}
                </span>
              );
            })}
          </div>
        )}
        {/* Additional */}
        {state.additionalPrice > 0 && (
          <div className="flex justify-between">
            <span className="text-neutral-500">{t('pay.additional')}</span>
            <span className="font-medium text-neutral-600">
              ~{formatVND(state.additionalPrice)}
            </span>
          </div>
        )}
        {/* Subtotal */}
        <div className="flex justify-between border-t border-neutral-100 pt-2">
          <span className="text-neutral-500">{t('pay.subtotal')}</span>
          <span className="font-medium">{formatVND(state.totalPrice)}</span>
        </div>
        {/* Discount */}
        {state.discountApplied && (
          <div className="flex justify-between text-green-600">
            <span>{t('pay.discountAmt')}</span>
            <span className="font-semibold">
              -{formatVND(Math.round((state.totalPrice * state.discountPercent) / 100))}
            </span>
          </div>
        )}
        {/* Total */}
        <div className="flex justify-between border-t border-rose-200 pt-2 text-base font-bold text-rose-500">
          <span>{t('pay.total')}</span>
          <span>{formatVND(state.finalPrice)}</span>
        </div>
      </div>
    </div>
  );
}

function BankTransferPanel({ onConfirm }: { onConfirm: () => void }) {
  const { t } = useLanguage();
  const { state } = useBooking();
  const [selectedBank, setSelectedBank] = useState(BANK_ACCOUNTS[0]);
  const [copied, setCopied] = useState<string | null>(null);

  const reference = state.bookingId ? generateTransferReference(state.bookingId) : '';

  const copyText = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = async () => {
    const text = `${t('bank.accountNumber')}: ${selectedBank.accountNumber}\n${t('bank.accountName')}: ${selectedBank.accountName}\n${t('bank.amount')}: ${formatVND(state.finalPrice)}\n${t('bank.reference')}: ${reference}`;
    await copyText(text, 'all');
  };

  return (
    <div className="space-y-4">
      {/* Bank selector */}
      <div>
        <p className="mb-2 text-sm font-semibold text-neutral-600">{t('bank.selectBank')}</p>
        <div className="flex flex-wrap gap-2">
          {BANK_ACCOUNTS.map((bank) => (
            <button
              key={bank.id}
              onClick={() => setSelectedBank(bank)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all ${
                selectedBank.id === bank.id
                  ? 'border-rose-400 bg-rose-50 text-rose-600 shadow-sm'
                  : 'border-neutral-200 text-neutral-600 hover:border-rose-200 hover:bg-rose-50'
              }`}
            >
              {bank.logo} {bank.name}
            </button>
          ))}
        </div>
      </div>

      {/* Transfer details */}
      <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm space-y-3">
        {[
          { label: t('bank.accountNumber'), value: selectedBank.accountNumber },
          { label: t('bank.accountName'), value: selectedBank.accountName },
          { label: t('bank.amount'), value: formatVND(state.finalPrice) },
          { label: t('bank.reference'), value: reference },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-neutral-400">{label}</p>
              <p className="font-semibold text-neutral-800">{value}</p>
            </div>
            <button
              onClick={() => copyText(value, label)}
              className="flex-shrink-0 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs text-neutral-500 transition-all hover:border-rose-300 hover:text-rose-500"
            >
              {copied === label ? t('bank.copied') : '📋 Copy'}
            </button>
          </div>
        ))}
      </div>

      {/* Note */}
      <p className="rounded-xl bg-amber-50 border border-amber-100 px-4 py-3 text-xs text-amber-700">
        ℹ️ {t('bank.note')}
      </p>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={copyAll}
          className="flex items-center gap-2 rounded-full border border-rose-200 px-5 py-2.5 text-sm font-medium text-rose-500 transition-all hover:bg-rose-50"
        >
          📋 {copied === 'all' ? t('bank.copied') : t('bank.copyAll')}
        </button>
        <a
          href={selectedBank.deepLink}
          className="flex items-center gap-2 rounded-full bg-rose-400 px-5 py-2.5 text-sm font-semibold text-white shadow transition-all hover:bg-rose-500"
        >
          📱 {t('bank.openApp')} ({selectedBank.name})
        </a>
      </div>

      {/* Confirm transfer */}
      <button
        onClick={onConfirm}
        className="w-full rounded-full bg-green-500 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-green-600 active:scale-95"
      >
        ✅ {t('bank.confirm')}
      </button>
    </div>
  );
}

export default function PaymentStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { t, lang } = useLanguage();
  const { state, dispatch } = useBooking();
  const [showTransfer, setShowTransfer] = useState(false);

  const advanceCount = getAdvanceBookingCount();
  const spotsRemaining = Math.max(0, MAX_ADVANCE_DISCOUNT - advanceCount);
  const eligible = spotsRemaining > 0;

  const handleSelectPayment = (method: 'now' | 'store') => {
    dispatch({ type: 'SET_PAYMENT_METHOD', method });
  };

  const handleProceedToTransfer = () => {
    // Generate booking ID now
    const id = generateBookingId();
    dispatch({ type: 'SET_BOOKING_ID', id });
    setShowTransfer(true);
  };

  const saveAndProceed = (method: 'now' | 'store', transferRef?: string) => {
    const id = state.bookingId ?? generateBookingId();
    if (!state.bookingId) dispatch({ type: 'SET_BOOKING_ID', id });

    const record: BookingRecord = {
      id,
      createdAt: new Date().toISOString(),
      customerName: state.customerName,
      customerPhone: state.customerPhone,
      customerEmail: state.customerEmail,
      serviceType: state.serviceType!,
      selectedColorIds: state.selectedColorIds,
      selectedDesignIds: state.selectedDesignIds,
      selectedAdditionalServices: state.selectedAdditionalServices,
      appointmentDate: state.appointmentDate!,
      appointmentTime: state.appointmentTime!,
      paymentMethod: method,
      discountApplied: state.discountApplied,
      discountPercent: state.discountPercent,
      totalPrice: state.totalPrice,
      finalPrice: state.finalPrice,
      status: method === 'now' ? 'paid' : 'pending',
      notes: state.notes,
      transferReference: transferRef,
    };

    saveBooking(record);
    if (method === 'now') incrementAdvanceBookingCount();
    onNext();
  };

  const handleConfirmTransfer = () => {
    const ref = generateTransferReference(state.bookingId ?? '');
    saveAndProceed('now', ref);
  };

  const handlePayInStore = () => {
    saveAndProceed('store');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neutral-800">{t('pay.title')}</h2>
        <p className="mt-1 text-sm text-neutral-500">{t('pay.subtitle')}</p>
      </div>

      {/* Appointment summary */}
      {state.appointmentDate && state.appointmentTime && (
        <div className="rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm">
          📅 {formatDate(state.appointmentDate, lang)} — {state.appointmentTime}
          {state.customerName && ` · ${state.customerName}`}
        </div>
      )}

      <OrderSummary />

      {/* Non-refundable note */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
        {t('pay.noRefund')}
      </div>

      {!showTransfer ? (
        <>
          {/* Payment method cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Pay Now */}
            <button
              onClick={() => handleSelectPayment('now')}
              className={`rounded-2xl border-2 p-5 text-left transition-all ${
                state.paymentMethod === 'now'
                  ? 'border-rose-400 bg-rose-50 shadow-md'
                  : 'border-neutral-200 bg-white hover:border-rose-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">🏦</span>
                <div className="flex-1">
                  <h4 className="font-bold text-neutral-800">{t('pay.now')}</h4>
                  <p className="mt-0.5 text-xs text-neutral-500">{t('pay.nowDesc')}</p>
                </div>
                {state.paymentMethod === 'now' && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-400 text-white text-xs">
                    ✓
                  </div>
                )}
              </div>

              {eligible && (
                <div className="mt-3 rounded-lg bg-green-50 border border-green-200 px-3 py-2 text-xs">
                  <p className="font-bold text-green-700">🎉 {t('pay.discount')}</p>
                  <p className="text-green-600">{t('pay.firstClients')}</p>
                  <p className="mt-1 text-green-500">{t('pay.remaining', { n: spotsRemaining })}</p>
                </div>
              )}

              {state.paymentMethod === 'now' && state.discountApplied && (
                <p className="mt-2 text-xs font-bold text-green-600">
                  ✅ {t('pay.discountApplied')}
                </p>
              )}
            </button>

            {/* Pay in store */}
            <button
              onClick={() => handleSelectPayment('store')}
              className={`rounded-2xl border-2 p-5 text-left transition-all ${
                state.paymentMethod === 'store'
                  ? 'border-neutral-400 bg-neutral-50 shadow-md'
                  : 'border-neutral-200 bg-white hover:border-neutral-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">🏪</span>
                <div className="flex-1">
                  <h4 className="font-bold text-neutral-800">{t('pay.store')}</h4>
                  <p className="mt-0.5 text-xs text-neutral-500">{t('pay.storeDesc')}</p>
                </div>
                {state.paymentMethod === 'store' && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-500 text-white text-xs">
                    ✓
                  </div>
                )}
              </div>
            </button>
          </div>

          {/* Total with discount */}
          {state.paymentMethod && (
            <div className="rounded-2xl bg-rose-50 border border-rose-100 px-5 py-4 text-center">
              <p className="text-2xl font-bold text-rose-500">{formatVND(state.finalPrice)}</p>
              {state.discountApplied && (
                <p className="text-sm text-green-600 mt-1">✅ {t('pay.discount')} applied!</p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between pt-2">
            <button
              onClick={onBack}
              className="rounded-full border border-rose-200 px-6 py-2.5 text-sm font-semibold text-rose-400 transition-all hover:bg-rose-50"
            >
              ← {t('btn.back')}
            </button>
            {state.paymentMethod === 'now' ? (
              <button
                onClick={handleProceedToTransfer}
                className="rounded-full bg-rose-400 px-8 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-rose-500 active:scale-95"
              >
                {t('pay.proceed')} →
              </button>
            ) : state.paymentMethod === 'store' ? (
              <button
                onClick={handlePayInStore}
                className="rounded-full bg-neutral-700 px-8 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-neutral-800 active:scale-95"
              >
                {t('pay.confirm')} →
              </button>
            ) : null}
          </div>
        </>
      ) : (
        /* Bank transfer panel */
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-bold text-neutral-800">{t('bank.title')}</h3>
            <p className="mt-1 text-sm text-neutral-500">{t('bank.subtitle')}</p>
          </div>
          <BankTransferPanel onConfirm={handleConfirmTransfer} />
          <button
            onClick={() => setShowTransfer(false)}
            className="w-full rounded-full border border-neutral-200 py-2.5 text-sm text-neutral-500 transition-all hover:bg-neutral-50"
          >
            ← {t('btn.back')}
          </button>
        </div>
      )}
    </div>
  );
}
