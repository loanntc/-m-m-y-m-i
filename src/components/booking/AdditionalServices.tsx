'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { ADDITIONAL_SERVICES } from '@/data/services';
import { formatVND } from '@/lib/utils';
import type { SelectedAdditionalService, AdditionalServiceId, Language } from '@/types';

const ALL_FINGERS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface ServiceGroupProps {
  services: typeof ADDITIONAL_SERVICES;
  title: string;
  lang: Language;
  fingerPickerForId: AdditionalServiceId | null;
  getSelected: (id: AdditionalServiceId) => SelectedAdditionalService | undefined;
  toggleService: (id: AdditionalServiceId) => void;
  updateFingers: (id: AdditionalServiceId, fingers: number[]) => void;
  setFingerPickerForId: (id: AdditionalServiceId | null) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: (k: any) => string;
}

function ServiceGroup({
  services,
  title,
  lang,
  fingerPickerForId,
  getSelected,
  toggleService,
  updateFingers,
  setFingerPickerForId,
  t,
}: ServiceGroupProps) {
  return (
    <div>
      <h3 className="mb-3 font-semibold text-rose-500">{title}</h3>
      <div className="space-y-3">
        {services.map((svc) => {
          const selected = getSelected(svc.id as AdditionalServiceId);
          const isFingerPicker = fingerPickerForId === svc.id;

          return (
            <div
              key={svc.id}
              className={`overflow-hidden rounded-xl border transition-all ${
                selected ? 'border-rose-300 bg-rose-50' : 'border-neutral-100 bg-white'
              } shadow-sm`}
            >
              <div className="flex items-start gap-3 p-4">
                <button
                  onClick={() => toggleService(svc.id as AdditionalServiceId)}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all ${
                    selected
                      ? 'border-rose-400 bg-rose-400 text-white'
                      : 'border-neutral-300 hover:border-rose-300'
                  }`}
                >
                  {selected && <span className="text-xs">✓</span>}
                </button>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-800">
                        {lang === 'vi' ? svc.nameVi : svc.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {lang === 'vi' ? svc.descriptionVi : svc.description}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-bold text-rose-500">
                        {formatVND(svc.priceMin)}
                        {svc.priceMax !== svc.priceMin && ` – ${formatVND(svc.priceMax)}`}
                      </p>
                      <p className="text-xs text-neutral-400">
                        {lang === 'vi' ? svc.unitLabelVi : svc.unitLabel}
                      </p>
                    </div>
                  </div>

                  {selected && svc.unit === 'per_finger' && (
                    <div className="mt-3">
                      <button
                        onClick={() =>
                          setFingerPickerForId(
                            isFingerPicker ? null : (svc.id as AdditionalServiceId)
                          )
                        }
                        className="flex items-center gap-1 text-xs font-medium text-rose-400 hover:text-rose-600 transition-colors"
                      >
                        ✎{' '}
                        {selected.applyToAll
                          ? t('extras.allFingers')
                          : `${selected.selectedFingers.length} fingers selected`}
                      </button>
                      {isFingerPicker && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <button
                            onClick={() =>
                              updateFingers(svc.id as AdditionalServiceId, ALL_FINGERS)
                            }
                            className={`rounded-full px-2.5 py-1 text-xs transition-all ${
                              selected.applyToAll
                                ? 'bg-rose-400 text-white'
                                : 'bg-neutral-100 text-neutral-600 hover:bg-rose-50'
                            }`}
                          >
                            All (10)
                          </button>
                          {ALL_FINGERS.map((f) => {
                            const labels = [
                              'L.Th',
                              'L.In',
                              'L.Mi',
                              'L.Ri',
                              'L.Pi',
                              'R.Th',
                              'R.In',
                              'R.Mi',
                              'R.Ri',
                              'R.Pi',
                            ];
                            const active = selected.selectedFingers.includes(f);
                            return (
                              <button
                                key={f}
                                onClick={() => {
                                  const fingers = active
                                    ? selected.selectedFingers.filter((x) => x !== f)
                                    : [...selected.selectedFingers, f];
                                  updateFingers(svc.id as AdditionalServiceId, fingers);
                                }}
                                className={`rounded-full px-2.5 py-1 text-xs transition-all ${
                                  active
                                    ? 'bg-rose-400 text-white'
                                    : 'bg-neutral-100 text-neutral-600 hover:bg-rose-50'
                                }`}
                              >
                                {labels[f]}
                              </button>
                            );
                          })}
                        </div>
                      )}
                      <p className="mt-1 text-xs text-neutral-500">
                        {t('extras.estimatedCost')}:{' '}
                        <span className="font-semibold text-rose-500">
                          {formatVND(selected.estimatedCost)}
                        </span>
                      </p>
                    </div>
                  )}

                  {selected && svc.unit !== 'per_finger' && (
                    <p className="mt-1 text-xs text-neutral-500">
                      {t('extras.estimatedCost')}:{' '}
                      <span className="font-semibold text-rose-500">
                        {formatVND(selected.estimatedCost)}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdditionalServices({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { t, lang } = useLanguage();
  const { state, dispatch } = useBooking();
  const [fingerPickerForId, setFingerPickerForId] = useState<AdditionalServiceId | null>(null);

  const designUpgrades = ADDITIONAL_SERVICES.filter((s) => s.category === 'design_upgrade');
  const careServices = ADDITIONAL_SERVICES.filter((s) => s.category === 'care');

  const getSelected = (id: AdditionalServiceId) =>
    state.selectedAdditionalServices.find((s) => s.serviceId === id);

  const toggleService = (id: AdditionalServiceId) => {
    const current = state.selectedAdditionalServices;
    const existing = current.find((s) => s.serviceId === id);
    if (existing) {
      dispatch({
        type: 'SET_ADDITIONAL_SERVICES',
        services: current.filter((s) => s.serviceId !== id),
      });
    } else {
      const svc = ADDITIONAL_SERVICES.find((s) => s.id === id);
      if (!svc) return;
      const newItem: SelectedAdditionalService = {
        serviceId: id,
        applyToAll: svc.unit !== 'per_finger',
        selectedFingers: svc.unit === 'per_finger' ? ALL_FINGERS : [],
        estimatedCost: svc.unit === 'per_finger' ? svc.priceMin * 10 : svc.priceMin,
      };
      dispatch({
        type: 'SET_ADDITIONAL_SERVICES',
        services: [...current, newItem],
      });
    }
  };

  const updateFingers = (id: AdditionalServiceId, fingers: number[]) => {
    const svc = ADDITIONAL_SERVICES.find((s) => s.id === id);
    if (!svc) return;
    const updated = state.selectedAdditionalServices.map((s) => {
      if (s.serviceId !== id) return s;
      return {
        ...s,
        selectedFingers: fingers,
        applyToAll: fingers.length === 10,
        estimatedCost: svc.priceMin * fingers.length,
      };
    });
    dispatch({ type: 'SET_ADDITIONAL_SERVICES', services: updated });
  };

  const totalAdditional = state.selectedAdditionalServices.reduce(
    (sum, s) => sum + s.estimatedCost,
    0
  );

  const sharedProps = {
    lang,
    fingerPickerForId,
    getSelected,
    toggleService,
    updateFingers,
    setFingerPickerForId,
    t,
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neutral-800">{t('extras.title')}</h2>
        <p className="mt-1 text-sm text-neutral-500">{t('extras.subtitle')}</p>
      </div>

      <div className="rounded-xl bg-amber-50 border border-amber-100 px-4 py-3 text-sm text-amber-700">
        ℹ️ {t('extras.note')}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <ServiceGroup
          {...sharedProps}
          services={designUpgrades}
          title={t('services.additional.design')}
        />
        <ServiceGroup
          {...sharedProps}
          services={careServices}
          title={t('services.additional.care')}
        />
      </div>

      {state.selectedAdditionalServices.length > 0 && (
        <div className="rounded-xl bg-rose-50 border border-rose-100 p-4">
          <p className="text-sm font-semibold text-neutral-700">{t('extras.selected')}:</p>
          <div className="mt-2 space-y-1">
            {state.selectedAdditionalServices.map((s) => {
              const svc = ADDITIONAL_SERVICES.find((ss) => ss.id === s.serviceId);
              if (!svc) return null;
              return (
                <div key={s.serviceId} className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">{lang === 'vi' ? svc.nameVi : svc.name}</span>
                  <span className="font-medium text-rose-500">~{formatVND(s.estimatedCost)}</span>
                </div>
              );
            })}
            <div className="mt-2 flex items-center justify-between border-t border-rose-200 pt-2 text-sm font-bold">
              <span className="text-neutral-700">Total Extras (est.)</span>
              <span className="text-rose-500">{formatVND(totalAdditional)}</span>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-between gap-3 pt-2">
        <button
          onClick={onBack}
          className="rounded-full border border-rose-200 px-6 py-2.5 text-sm font-semibold text-rose-400 transition-all hover:bg-rose-50"
        >
          ← {t('btn.back')}
        </button>
        <div className="flex gap-3">
          <button
            onClick={onNext}
            className="rounded-full border border-neutral-200 px-5 py-2.5 text-sm font-medium text-neutral-500 transition-all hover:bg-neutral-50"
          >
            {t('extras.skip')}
          </button>
          <button
            onClick={onNext}
            className="rounded-full bg-rose-400 px-8 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-rose-500 active:scale-95"
          >
            {t('btn.next')} →
          </button>
        </div>
      </div>
    </div>
  );
}
