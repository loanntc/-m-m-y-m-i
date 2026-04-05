'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { SERVICE_PACKAGES, ADDITIONAL_SERVICES } from '@/data/services';
import { formatVND } from '@/lib/utils';
import type { ServiceType } from '@/types';

export default function ServiceSelection() {
  const { t, lang } = useLanguage();
  const { dispatch } = useBooking();

  const handleSelect = (serviceType: ServiceType) => {
    dispatch({ type: 'SELECT_SERVICE', serviceType });
  };

  const designUpgrades = ADDITIONAL_SERVICES.filter((s) => s.category === 'design_upgrade');
  const careServices = ADDITIONAL_SERVICES.filter((s) => s.category === 'care');

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-neutral-800">{t('services.title')}</h2>
        <p className="mt-2 text-neutral-500">{t('services.subtitle')}</p>
      </div>

      {/* Service cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {SERVICE_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className="relative overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md transition-all hover:shadow-xl hover:-translate-y-1"
          >
            {/* Popular badge */}
            {pkg.popular && (
              <div className="absolute right-4 top-4 rounded-full bg-rose-400 px-3 py-1 text-xs font-bold text-white shadow">
                {t('services.popular')}
              </div>
            )}

            {/* Gradient header */}
            <div
              className="flex h-36 items-center justify-center text-5xl"
              style={{ background: pkg.gradientCss }}
            >
              💅
            </div>

            <div className="p-5">
              <h3 className="text-xl font-bold text-neutral-800">
                {lang === 'vi' ? pkg.nameVi : pkg.name}
              </h3>
              <p className="mt-1 text-sm text-neutral-500 leading-relaxed">
                {lang === 'vi' ? pkg.descriptionVi : pkg.description}
              </p>

              <div className="my-4 text-2xl font-bold text-rose-500">{formatVND(pkg.price)}</div>

              {/* Includes list */}
              <div className="mb-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  {t('services.includes')}
                </p>
                <ul className="space-y-1">
                  {(lang === 'vi' ? pkg.includesVi : pkg.includes).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-600">
                      <svg
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSelect(pkg.id as ServiceType)}
                className="w-full rounded-full bg-rose-400 py-2.5 text-sm font-semibold text-white transition-all hover:bg-rose-500 hover:shadow-md active:scale-95"
              >
                {t('services.bookNow')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Additional services preview */}
      <div id="additional-services" className="rounded-2xl border border-rose-100 bg-rose-50 p-6">
        <h3 className="text-xl font-bold text-neutral-800">{t('services.additional.title')}</h3>
        <p className="mt-1 text-sm text-neutral-500">{t('services.additional.subtitle')}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {/* Design upgrades */}
          <div>
            <h4 className="mb-3 font-semibold text-rose-500">{t('services.additional.design')}</h4>
            <div className="space-y-2">
              {designUpgrades.map((svc) => (
                <div
                  key={svc.id}
                  className="flex items-center justify-between rounded-lg bg-white px-4 py-2.5 shadow-sm"
                >
                  <span className="text-sm font-medium text-neutral-700">
                    {lang === 'vi' ? svc.nameVi : svc.name}
                  </span>
                  <span className="text-xs text-rose-500 font-semibold">
                    {formatVND(svc.priceMin)}
                    {svc.priceMax !== svc.priceMin && ` – ${formatVND(svc.priceMax)}`}
                    <span className="text-neutral-400 font-normal ml-0.5">
                      {lang === 'vi' ? svc.unitLabelVi : svc.unitLabel}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Care services */}
          <div>
            <h4 className="mb-3 font-semibold text-rose-500">{t('services.additional.care')}</h4>
            <div className="space-y-2">
              {careServices.map((svc) => (
                <div
                  key={svc.id}
                  className="flex items-center justify-between rounded-lg bg-white px-4 py-2.5 shadow-sm"
                >
                  <span className="text-sm font-medium text-neutral-700">
                    {lang === 'vi' ? svc.nameVi : svc.name}
                  </span>
                  <span className="text-xs text-rose-500 font-semibold">
                    {formatVND(svc.priceMin)}
                    {svc.priceMax !== svc.priceMin && ` – ${formatVND(svc.priceMax)}`}
                    <span className="text-neutral-400 font-normal ml-0.5">
                      {lang === 'vi' ? svc.unitLabelVi : svc.unitLabel}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-neutral-400">{t('extras.note')}</p>
      </div>
    </div>
  );
}
