'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { NAIL_DESIGNS, DESIGN_CATEGORIES } from '@/data/designs';
import { SERVICE_PACKAGES } from '@/data/services';
import type { NailDesign } from '@/types';

function DesignCard({
  design,
  selected,
  compareSelected,
  onSelect,
  onCompare,
  compareMode,
  lang,
}: {
  design: NailDesign;
  selected: boolean;
  compareSelected: boolean;
  onSelect: () => void;
  onCompare: () => void;
  compareMode: boolean;
  lang: 'en' | 'vi';
}) {
  return (
    <div
      className={`group relative cursor-pointer overflow-hidden rounded-xl border-2 transition-all hover:shadow-md ${
        selected
          ? 'border-rose-400 shadow-lg'
          : compareSelected
            ? 'border-purple-400 shadow-md'
            : 'border-transparent hover:border-rose-200'
      } bg-white`}
      onClick={compareMode ? onCompare : onSelect}
    >
      {/* Design preview */}
      <div className="h-24 w-full" style={{ background: design.gradientCss }} />

      {/* Info */}
      <div className="p-3">
        <h4 className="text-xs font-bold text-neutral-800 leading-tight">
          {lang === 'vi' ? design.nameVi : design.name}
        </h4>
        <p className="mt-0.5 text-[10px] text-neutral-500 leading-tight line-clamp-2">
          {lang === 'vi' ? design.descriptionVi : design.description}
        </p>
        <span className="mt-1.5 inline-block rounded-full bg-rose-50 px-2 py-0.5 text-[9px] font-medium text-rose-500 capitalize">
          {design.category.replace('_', ' ')}
        </span>
      </div>

      {/* Selected indicator */}
      {selected && (
        <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-rose-400 text-[11px] text-white shadow">
          ✓
        </div>
      )}
      {compareSelected && !selected && (
        <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-purple-400 text-[11px] text-white shadow">
          ↔
        </div>
      )}
    </div>
  );
}

function DesignComparePanel({
  designs,
  lang,
}: {
  designs: (NailDesign | undefined)[];
  lang: 'en' | 'vi';
}) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-md">
      <h3 className="mb-4 text-center text-sm font-semibold text-neutral-600">↔ Compare Designs</h3>
      <div className="flex gap-4">
        {[0, 1].map((i) => {
          const d = designs[i];
          return (
            <div key={i} className="flex-1">
              {d ? (
                <div className="overflow-hidden rounded-xl border border-rose-100">
                  <div className="h-32 w-full" style={{ background: d.gradientCss }} />
                  <div className="p-3 text-center">
                    <p className="text-xs font-bold text-neutral-800">
                      {lang === 'vi' ? d.nameVi : d.name}
                    </p>
                    <p className="mt-1 text-[10px] text-neutral-500">
                      {lang === 'vi' ? d.descriptionVi : d.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-48 items-center justify-center rounded-xl border-2 border-dashed border-purple-200 text-xs text-purple-300">
                  Select a design
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function DesignSelection({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { t, lang } = useLanguage();
  const { state, dispatch } = useBooking();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [compareMode, setCompareMode] = useState(false);
  const [compareDesigns, setCompareDesigns] = useState<string[]>([]);

  const pkg = SERVICE_PACKAGES.find((p) => p.id === state.serviceType);
  const maxDesigns = pkg?.maxDesigns ?? 1;

  const filtered =
    activeCategory === 'all'
      ? NAIL_DESIGNS
      : NAIL_DESIGNS.filter((d) => d.category === activeCategory);

  const handleSelect = (designId: string) => {
    if (state.designConfirmed) return;
    dispatch({ type: 'TOGGLE_DESIGN', designId, maxDesigns });
  };

  const handleCompare = (designId: string) => {
    setCompareDesigns((prev) => {
      if (prev.includes(designId)) return prev.filter((d) => d !== designId);
      if (prev.length >= 2) return [prev[1], designId];
      return [...prev, designId];
    });
  };

  const handleMoveUp = (idx: number) => {
    if (state.designConfirmed || idx === 0) return;
    const order = [...state.designOrder];
    [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
    dispatch({ type: 'REORDER_DESIGNS', designOrder: order });
  };

  const handleMoveDown = (idx: number) => {
    if (state.designConfirmed || idx === state.designOrder.length - 1) return;
    const order = [...state.designOrder];
    [order[idx], order[idx + 1]] = [order[idx + 1], order[idx]];
    dispatch({ type: 'REORDER_DESIGNS', designOrder: order });
  };

  const compareDesignObjs = compareDesigns.map((id) => NAIL_DESIGNS.find((d) => d.id === id));

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-neutral-800">{t('design.title')}</h2>
        <p className="mt-1 text-sm text-neutral-500">{t('design.subtitle', { max: maxDesigns })}</p>
      </div>

      {/* Selected designs with ordering */}
      {state.designOrder.length > 0 && (
        <div className="rounded-xl bg-rose-50 p-4">
          <p className="mb-3 text-sm font-semibold text-neutral-600">
            {state.designConfirmed ? t('design.confirmed') : t('design.order')}
          </p>
          {state.designConfirmed && (
            <p className="mb-3 text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2">
              🔒 {t('design.cannotChange')}
            </p>
          )}
          <div className="space-y-2">
            {state.designOrder.map((id, idx) => {
              const d = NAIL_DESIGNS.find((dd) => dd.id === id);
              if (!d) return null;
              return (
                <div
                  key={id}
                  className="flex items-center gap-3 rounded-lg bg-white px-4 py-2.5 shadow-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-500">
                    {idx + 1}
                  </span>
                  <div className="h-8 w-14 rounded" style={{ background: d.gradientCss }} />
                  <span className="flex-1 text-sm font-medium text-neutral-700">
                    {lang === 'vi' ? d.nameVi : d.name}
                  </span>
                  {!state.designConfirmed && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleMoveUp(idx)}
                        disabled={idx === 0}
                        className="rounded p-1 text-neutral-400 hover:text-rose-500 disabled:opacity-30"
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => handleMoveDown(idx)}
                        disabled={idx === state.designOrder.length - 1}
                        className="rounded p-1 text-neutral-400 hover:text-rose-500 disabled:opacity-30"
                      >
                        ↓
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {!state.designConfirmed && (
            <button
              onClick={() => dispatch({ type: 'CONFIRM_DESIGN' })}
              className="mt-3 w-full rounded-full bg-rose-400 py-2 text-sm font-semibold text-white transition-all hover:bg-rose-500"
            >
              🔒 {t('design.confirm')}
            </button>
          )}
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => {
            setCompareMode(!compareMode);
            setCompareDesigns([]);
          }}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
            compareMode
              ? 'bg-purple-400 text-white shadow-md'
              : 'border border-purple-200 text-purple-400 hover:bg-purple-50'
          }`}
        >
          ↔ {t('design.compareMode')}
        </button>
      </div>

      {/* Compare panel */}
      {compareMode && <DesignComparePanel designs={compareDesignObjs} lang={lang} />}

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {DESIGN_CATEGORIES.map((cat) => (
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

      {/* Design grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((design) => (
          <DesignCard
            key={design.id}
            design={design}
            selected={state.selectedDesignIds.includes(design.id)}
            compareSelected={compareDesigns.includes(design.id)}
            onSelect={() => handleSelect(design.id)}
            onCompare={() => handleCompare(design.id)}
            compareMode={compareMode}
            lang={lang}
          />
        ))}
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
          onClick={onNext}
          disabled={state.selectedDesignIds.length === 0}
          className={`rounded-full px-8 py-2.5 text-sm font-semibold text-white transition-all ${
            state.selectedDesignIds.length > 0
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
