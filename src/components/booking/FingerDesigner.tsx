'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { NAIL_COLORS } from '@/data/colors';
import { NAIL_DESIGNS } from '@/data/designs';

const FINGERS = [
  { id: 0, nameEn: 'L. Thumb', nameVi: 'Cái T', hand: 'left' },
  { id: 1, nameEn: 'L. Index', nameVi: 'Trỏ T', hand: 'left' },
  { id: 2, nameEn: 'L. Middle', nameVi: 'Giữa T', hand: 'left' },
  { id: 3, nameEn: 'L. Ring', nameVi: 'Áp Út T', hand: 'left' },
  { id: 4, nameEn: 'L. Pinky', nameVi: 'Út T', hand: 'left' },
  { id: 5, nameEn: 'R. Thumb', nameVi: 'Cái P', hand: 'right' },
  { id: 6, nameEn: 'R. Index', nameVi: 'Trỏ P', hand: 'right' },
  { id: 7, nameEn: 'R. Middle', nameVi: 'Giữa P', hand: 'right' },
  { id: 8, nameEn: 'R. Ring', nameVi: 'Áp Út P', hand: 'right' },
  { id: 9, nameEn: 'R. Pinky', nameVi: 'Út P', hand: 'right' },
];

function HandFingerRow({
  hand,
  selectedFinger,
  fingerDesigns,
  primaryColorId,
  onSelectFinger,
}: {
  hand: 'left' | 'right';
  selectedFinger: number | null;
  fingerDesigns: { finger: number; colorId: string; designIds: string[] }[];
  primaryColorId: string | null;
  onSelectFinger: (f: number) => void;
}) {
  const fingers = FINGERS.filter((f) => f.hand === hand);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-2">
        {fingers.map((f) => {
          const fd = fingerDesigns.find((d) => d.finger === f.id);
          const colorId = fd?.colorId ?? primaryColorId;
          const color = NAIL_COLORS.find((c) => c.id === colorId);
          const isSelected = selectedFinger === f.id;

          return (
            <button
              key={f.id}
              onClick={() => onSelectFinger(f.id)}
              className={`flex flex-col items-center gap-1 rounded-xl p-2 transition-all ${
                isSelected ? 'bg-rose-100 ring-2 ring-rose-400' : 'hover:bg-rose-50'
              }`}
            >
              {/* Finger visual */}
              <div className="relative">
                <div
                  className="h-16 w-8 rounded-t-full rounded-b-lg border border-white/50 shadow-sm"
                  style={{ backgroundColor: '#FDDCCE' }}
                />
                {/* Nail */}
                <div
                  className="absolute left-1 right-1 top-1 h-6 rounded-t-full border border-white/30 shadow-inner transition-colors"
                  style={{ backgroundColor: color?.hex ?? '#EDD5C5' }}
                />
                {fd?.designIds && fd.designIds.length > 0 && (
                  <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-rose-400 text-[8px] leading-3 text-white text-center">
                    ✦
                  </div>
                )}
              </div>
              <span className="text-[8px] font-medium text-neutral-500 leading-none">
                {f.nameEn.split('. ')[1]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function FingerDesigner({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { t, lang } = useLanguage();
  const { state, dispatch } = useBooking();
  const [selectedFinger, setSelectedFinger] = useState<number | null>(null);

  const handleApplyAll = () => {
    dispatch({ type: 'SET_APPLY_ALL_FINGERS', applyAll: true });
    setSelectedFinger(null);
  };

  const handleCustomize = () => {
    dispatch({ type: 'SET_APPLY_ALL_FINGERS', applyAll: false });
  };

  const getFingerDesign = (fingerId: number) =>
    state.fingerDesigns.find((f) => f.finger === fingerId);

  const setFingerColor = (fingerId: number, colorId: string) => {
    const existing = getFingerDesign(fingerId);
    dispatch({
      type: 'UPDATE_FINGER_DESIGN',
      fingerDesign: {
        finger: fingerId,
        colorId,
        designIds: existing?.designIds ?? [],
      },
    });
  };

  const toggleFingerDesign = (fingerId: number, designId: string) => {
    const existing = getFingerDesign(fingerId);
    const currentDesigns = existing?.designIds ?? [];
    const updated = currentDesigns.includes(designId)
      ? currentDesigns.filter((d) => d !== designId)
      : [...currentDesigns, designId];
    dispatch({
      type: 'UPDATE_FINGER_DESIGN',
      fingerDesign: {
        finger: fingerId,
        colorId: existing?.colorId ?? state.primaryColorId ?? state.selectedColorIds[0] ?? '',
        designIds: updated,
      },
    });
  };

  const selectedFingerData = selectedFinger !== null ? getFingerDesign(selectedFinger) : null;
  const selectedFingerInfo = FINGERS.find((f) => f.id === selectedFinger);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neutral-800">{t('finger.title')}</h2>
        <p className="mt-1 text-sm text-neutral-500">{t('finger.subtitle')}</p>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-3">
        <button
          onClick={handleApplyAll}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-all ${
            state.applyToAllFingers
              ? 'bg-rose-400 text-white shadow-md'
              : 'border border-rose-200 text-rose-400 hover:bg-rose-50'
          }`}
        >
          ✦ {t('finger.applyAll')}
        </button>
        <button
          onClick={handleCustomize}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-all ${
            !state.applyToAllFingers
              ? 'bg-rose-400 text-white shadow-md'
              : 'border border-rose-200 text-rose-400 hover:bg-rose-50'
          }`}
        >
          ✎ {t('finger.customize')}
        </button>
      </div>

      {!state.applyToAllFingers && (
        <div className="space-y-4">
          {/* Hand display */}
          <div className="grid gap-6 rounded-2xl border border-rose-100 bg-white p-6 shadow-sm sm:grid-cols-2">
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs font-semibold text-neutral-500">{t('finger.leftHand')}</p>
              <HandFingerRow
                hand="left"
                selectedFinger={selectedFinger}
                fingerDesigns={state.fingerDesigns}
                primaryColorId={state.primaryColorId ?? state.selectedColorIds[0] ?? null}
                onSelectFinger={setSelectedFinger}
              />
            </div>
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs font-semibold text-neutral-500">{t('finger.rightHand')}</p>
              <HandFingerRow
                hand="right"
                selectedFinger={selectedFinger}
                fingerDesigns={state.fingerDesigns}
                primaryColorId={state.primaryColorId ?? state.selectedColorIds[0] ?? null}
                onSelectFinger={setSelectedFinger}
              />
            </div>
          </div>

          {/* Selected finger editor */}
          {selectedFinger !== null && (
            <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-md">
              <h3 className="mb-4 text-sm font-bold text-neutral-700">
                ✎ {lang === 'vi' ? selectedFingerInfo?.nameVi : selectedFingerInfo?.nameEn}
              </h3>

              {/* Color picker */}
              <div className="mb-4">
                <p className="mb-2 text-xs font-semibold text-neutral-500">{t('finger.color')}</p>
                <div className="flex flex-wrap gap-2">
                  {state.selectedColorIds.map((colorId) => {
                    const color = NAIL_COLORS.find((c) => c.id === colorId);
                    const isActive =
                      (selectedFingerData?.colorId ??
                        state.primaryColorId ??
                        state.selectedColorIds[0]) === colorId;
                    return (
                      <button
                        key={colorId}
                        onClick={() => setFingerColor(selectedFinger, colorId)}
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-all ${
                          isActive
                            ? 'bg-rose-50 ring-2 ring-rose-400'
                            : 'bg-neutral-50 hover:bg-rose-50'
                        }`}
                      >
                        <div
                          className="h-4 w-4 rounded-full shadow-sm"
                          style={{ backgroundColor: color?.hex }}
                        />
                        {lang === 'vi' ? color?.nameVi : color?.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Design picker */}
              {state.selectedDesignIds.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-neutral-500">
                    {t('finger.design')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {state.selectedDesignIds.map((designId) => {
                      const design = NAIL_DESIGNS.find((d) => d.id === designId);
                      const isActive = selectedFingerData?.designIds.includes(designId) ?? false;
                      return (
                        <button
                          key={designId}
                          onClick={() => toggleFingerDesign(selectedFinger, designId)}
                          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-all ${
                            isActive
                              ? 'bg-rose-50 ring-2 ring-rose-400'
                              : 'bg-neutral-50 hover:bg-rose-50'
                          }`}
                        >
                          <div
                            className="h-4 w-8 rounded"
                            style={{ background: design?.gradientCss }}
                          />
                          {lang === 'vi' ? design?.nameVi : design?.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {selectedFinger === null && (
            <p className="text-center text-sm text-neutral-400">{t('finger.selectFinger')}</p>
          )}
        </div>
      )}

      {/* All fingers summary when apply all */}
      {state.applyToAllFingers && (
        <div className="rounded-2xl border border-rose-100 bg-rose-50 p-5">
          <p className="text-sm text-neutral-600">
            ✦ Your selected color(s) and design(s) will be applied uniformly to all 10 fingers.
          </p>
          {state.selectedColorIds.length > 0 && (
            <div className="mt-3 flex gap-2">
              {state.selectedColorIds.map((id) => {
                const c = NAIL_COLORS.find((cc) => cc.id === id);
                return (
                  <div
                    key={id}
                    className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 shadow-sm"
                  >
                    <div className="h-4 w-4 rounded-full" style={{ backgroundColor: c?.hex }} />
                    <span className="text-xs">{lang === 'vi' ? c?.nameVi : c?.name}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-2">
        <button
          onClick={onBack}
          className="rounded-full border border-rose-200 px-6 py-2.5 text-sm font-semibold text-rose-400 transition-all hover:bg-rose-50"
        >
          ← {t('btn.back')}
        </button>
        <button
          onClick={onNext}
          className="rounded-full bg-rose-400 px-8 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-rose-500 active:scale-95"
        >
          {t('btn.next')} →
        </button>
      </div>
    </div>
  );
}
