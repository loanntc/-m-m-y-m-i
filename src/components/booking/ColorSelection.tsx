'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { NAIL_COLORS, COLOR_CATEGORIES } from '@/data/colors';
import { SERVICE_PACKAGES } from '@/data/services';
import type { NailColor } from '@/types';

// Hand illustration with colored nails
function HandPreview({ color, label }: { color: NailColor | null; label?: string }) {
  const bg = color ? color.hex : '#EDD5C5';
  const textColor = color ? color.hex : '#D4B896';

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Stylized hand with colored nails */}
      <div className="relative flex flex-col items-center">
        {/* Hand SVG illustration */}
        <svg
          width="140"
          height="180"
          viewBox="0 0 140 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Palm */}
          <ellipse cx="70" cy="130" rx="45" ry="45" fill="#FDDCCE" />
          {/* Thumb */}
          <rect x="12" y="95" width="22" height="50" rx="11" fill="#FDDCCE" />
          <rect x="13" y="91" width="20" height="16" rx="8" fill={bg} />
          {/* Index */}
          <rect x="36" y="55" width="22" height="65" rx="11" fill="#FDDCCE" />
          <rect x="37" y="51" width="20" height="18" rx="8" fill={bg} />
          {/* Middle */}
          <rect x="59" y="48" width="22" height="72" rx="11" fill="#FDDCCE" />
          <rect x="60" y="44" width="20" height="18" rx="8" fill={bg} />
          {/* Ring */}
          <rect x="82" y="53" width="22" height="67" rx="11" fill="#FDDCCE" />
          <rect x="83" y="49" width="20" height="18" rx="8" fill={bg} />
          {/* Pinky */}
          <rect x="105" y="62" width="20" height="58" rx="10" fill="#FDDCCE" />
          <rect x="106" y="58" width="18" height="16" rx="7" fill={bg} />
        </svg>

        {/* Color name badge */}
        <div
          className="mt-1 rounded-full px-3 py-1 text-xs font-semibold text-white shadow"
          style={{ backgroundColor: textColor !== '#EDD5C5' ? textColor : '#C8A99A' }}
        >
          {color ? (label ?? color.name) : 'Select a color'}
        </div>
      </div>
    </div>
  );
}

export default function ColorSelection({ onNext }: { onNext: () => void }) {
  const { t, lang } = useLanguage();
  const { state, dispatch } = useBooking();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [compareMode, setCompareMode] = useState(false);
  const [compareColors, setCompareColors] = useState<string[]>([]);

  const pkg = SERVICE_PACKAGES.find((p) => p.id === state.serviceType);
  const maxColors = pkg?.maxColors ?? 1;

  const filteredColors =
    activeCategory === 'all'
      ? NAIL_COLORS
      : NAIL_COLORS.filter((c) => c.category === activeCategory);

  const handleColorToggle = (colorId: string) => {
    if (compareMode) {
      setCompareColors((prev) => {
        if (prev.includes(colorId)) return prev.filter((c) => c !== colorId);
        if (prev.length >= 2) return [prev[1], colorId];
        return [...prev, colorId];
      });
      return;
    }
    dispatch({ type: 'TOGGLE_COLOR', colorId, maxColors });
  };

  const compareColorObjects = compareColors.map((id) => NAIL_COLORS.find((c) => c.id === id));

  const canProceed = state.selectedColorIds.length > 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neutral-800">{t('color.title')}</h2>
        <p className="mt-1 text-sm text-neutral-500">{t('color.subtitle', { max: maxColors })}</p>
      </div>

      {/* Selected colors preview */}
      {state.selectedColorIds.length > 0 && (
        <div className="rounded-xl bg-rose-50 p-4">
          <p className="mb-3 text-sm font-semibold text-neutral-600">{t('color.selected')}:</p>
          <div className="flex flex-wrap gap-3">
            {state.selectedColorIds.map((id) => {
              const color = NAIL_COLORS.find((c) => c.id === id);
              if (!color) return null;
              return (
                <div
                  key={id}
                  className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm"
                >
                  <div
                    className="h-5 w-5 rounded-full border border-white shadow"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-xs font-medium text-neutral-700">
                    {lang === 'vi' ? color.nameVi : color.name}
                  </span>
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_COLOR', colorId: id, maxColors })}
                    className="text-neutral-400 hover:text-rose-500 transition-colors"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Compare toggle */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => {
            setCompareMode(!compareMode);
            setCompareColors([]);
          }}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
            compareMode
              ? 'bg-rose-400 text-white shadow-md'
              : 'border border-rose-200 text-rose-400 hover:bg-rose-50'
          }`}
        >
          <span>↔</span>
          {t('color.compare')}
        </button>
        {compareMode && <p className="text-sm text-neutral-500">{t('color.compareHint')}</p>}
      </div>

      {/* Compare panel */}
      {compareMode && compareColors.length > 0 && (
        <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-md">
          <h3 className="mb-4 text-center text-sm font-semibold text-neutral-600">
            {compareColors.length === 2
              ? t('color.comparing', {
                  a:
                    lang === 'vi'
                      ? (compareColorObjects[0]?.nameVi ?? '')
                      : (compareColorObjects[0]?.name ?? ''),
                  b:
                    lang === 'vi'
                      ? (compareColorObjects[1]?.nameVi ?? '')
                      : (compareColorObjects[1]?.name ?? ''),
                })
              : 'Select another color to compare'}
          </h3>
          <div className="flex items-start justify-center gap-8">
            {compareColors.map((id) => {
              const color = NAIL_COLORS.find((c) => c.id === id);
              return (
                <div key={id} className="flex flex-col items-center">
                  <HandPreview
                    color={color ?? null}
                    label={lang === 'vi' ? color?.nameVi : color?.name}
                  />
                </div>
              );
            })}
          </div>
          {compareColors.length === 1 && (
            <p className="mt-4 text-center text-sm text-neutral-400">
              Select one more color to compare...
            </p>
          )}
        </div>
      )}

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {COLOR_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              activeCategory === cat.id
                ? 'bg-rose-400 text-white shadow'
                : 'bg-neutral-100 text-neutral-600 hover:bg-rose-50 hover:text-rose-500'
            }`}
          >
            {lang === 'vi' ? cat.labelVi : cat.label}
          </button>
        ))}
      </div>

      {/* Color grid */}
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-8">
        {filteredColors.map((color) => {
          const isSelected = state.selectedColorIds.includes(color.id);
          const isCompare = compareColors.includes(color.id);

          return (
            <button
              key={color.id}
              onClick={() => handleColorToggle(color.id)}
              className={`group flex flex-col items-center gap-1.5 rounded-xl p-2 transition-all hover:bg-rose-50 ${
                isSelected || isCompare ? 'bg-rose-50 ring-2 ring-rose-400 ring-offset-1' : ''
              }`}
              title={lang === 'vi' ? color.nameVi : color.name}
            >
              <div className="relative">
                <div
                  className="h-10 w-10 rounded-full shadow-md transition-transform group-hover:scale-110"
                  style={{ backgroundColor: color.hex }}
                />
                {(isSelected || isCompare) && (
                  <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-400 text-[9px] text-white">
                    {isCompare ? '↔' : '✓'}
                  </div>
                )}
              </div>
              <span className="max-w-full truncate text-center text-[9px] font-medium text-neutral-500 leading-tight">
                {lang === 'vi' ? color.nameVi : color.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hand preview for selected (non-compare mode) */}
      {!compareMode && state.selectedColorIds.length > 0 && (
        <div className="flex flex-wrap justify-center gap-8 rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
          {state.selectedColorIds.map((id) => {
            const color = NAIL_COLORS.find((c) => c.id === id);
            return (
              <HandPreview
                key={id}
                color={color ?? null}
                label={lang === 'vi' ? color?.nameVi : color?.name}
              />
            );
          })}
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-end pt-2">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`rounded-full px-8 py-3 font-semibold text-white transition-all ${
            canProceed
              ? 'bg-rose-400 shadow-md hover:bg-rose-500 hover:shadow-lg active:scale-95'
              : 'cursor-not-allowed bg-neutral-300'
          }`}
        >
          {t('btn.next')} →
        </button>
      </div>
    </div>
  );
}
