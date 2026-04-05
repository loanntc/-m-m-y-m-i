'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { SERVICE_PACKAGES, ADDITIONAL_SERVICES } from '@/data/services';
import { formatVND } from '@/lib/utils';

function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-amber-50 px-4 py-20 sm:px-6 lg:px-8">
      {/* Decorative circles */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-rose-100 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-amber-100 opacity-40 blur-3xl" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-rose-500 shadow-sm ring-1 ring-rose-100">
          <span>✨</span>
          <span>Premium Nail Studio · Ho Chi Minh City</span>
        </div>

        <h1 className="text-5xl font-bold leading-tight tracking-tight text-neutral-800 sm:text-6xl lg:text-7xl">
          <span className="block">{t('hero.title')}</span>
          <span className="mt-2 block bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
            {t('hero.title2')}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-500 leading-relaxed">
          {t('hero.subtitle')}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/booking"
            className="rounded-full bg-rose-400 px-10 py-4 text-base font-bold text-white shadow-lg shadow-rose-200 transition-all hover:bg-rose-500 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
          >
            💅 {t('hero.cta')}
          </Link>
          <Link
            href="#services"
            className="rounded-full border-2 border-rose-200 bg-white px-10 py-4 text-base font-semibold text-rose-500 transition-all hover:bg-rose-50 hover:border-rose-300"
          >
            {t('hero.explore')} ↓
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-8">
          {[
            { value: '500+', label: 'Happy Clients', labelVi: 'Khách Hàng Hài Lòng' },
            { value: '20+', label: 'Design Styles', labelVi: 'Kiểu Thiết Kế' },
            { value: '5★', label: 'Rating', labelVi: 'Đánh Giá' },
          ].map((stat) => (
            <div key={stat.value} className="text-center">
              <div className="text-3xl font-bold text-rose-500">{stat.value}</div>
              <div className="text-sm text-neutral-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const { t, lang } = useLanguage();

  return (
    <section id="services" className="px-4 py-16 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-neutral-800 sm:text-4xl">{t('services.title')}</h2>
          <p className="mt-3 text-neutral-500">{t('services.subtitle')}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SERVICE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative overflow-hidden rounded-2xl border bg-white shadow-md transition-all hover:shadow-xl hover:-translate-y-1 ${
                pkg.popular ? 'border-rose-300' : 'border-rose-100'
              }`}
            >
              {pkg.popular && (
                <div className="absolute right-4 top-4 z-10 rounded-full bg-rose-400 px-3 py-1 text-xs font-bold text-white shadow">
                  {t('services.popular')} ⭐
                </div>
              )}
              <div
                className="flex h-44 items-center justify-center text-6xl"
                style={{ background: pkg.gradientCss }}
              >
                💅
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-800">
                  {lang === 'vi' ? pkg.nameVi : pkg.name}
                </h3>
                <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
                  {lang === 'vi' ? pkg.descriptionVi : pkg.description}
                </p>
                <div className="my-4 text-3xl font-bold text-rose-500">{formatVND(pkg.price)}</div>
                <ul className="mb-5 space-y-2">
                  {(lang === 'vi' ? pkg.includesVi : pkg.includes).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-600">
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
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
                <Link
                  href={`/booking?service=${pkg.id}`}
                  className="block w-full rounded-full bg-rose-400 py-3 text-center text-sm font-bold text-white transition-all hover:bg-rose-500 hover:shadow-md"
                >
                  {t('services.bookNow')} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdditionalServicesSection() {
  const { t, lang } = useLanguage();
  const designUpgrades = ADDITIONAL_SERVICES.filter((s) => s.category === 'design_upgrade');
  const careServices = ADDITIONAL_SERVICES.filter((s) => s.category === 'care');

  return (
    <section className="bg-gradient-to-br from-rose-50 to-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-neutral-800">{t('services.additional.title')}</h2>
          <p className="mt-2 text-neutral-500">{t('services.additional.subtitle')}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {[
            { title: t('services.additional.design'), items: designUpgrades, icon: '✦' },
            { title: t('services.additional.care'), items: careServices, icon: '🌿' },
          ].map(({ title, items, icon }) => (
            <div key={title} className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-rose-500">
                <span>{icon}</span> {title}
              </h3>
              <div className="space-y-2">
                {items.map((svc) => (
                  <div
                    key={svc.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-rose-50 px-4 py-2.5"
                  >
                    <span className="text-sm text-neutral-700">
                      {lang === 'vi' ? svc.nameVi : svc.name}
                    </span>
                    <span className="shrink-0 text-xs font-bold text-rose-500">
                      {formatVND(svc.priceMin)}
                      {svc.priceMax !== svc.priceMin && ` – ${formatVND(svc.priceMax)}`}
                      <span className="font-normal text-neutral-400">
                        {lang === 'vi' ? svc.unitLabelVi : svc.unitLabel}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-neutral-400">{t('extras.note')}</p>
      </div>
    </section>
  );
}

function ProcessSection() {
  const { lang } = useLanguage();

  const steps = [
    {
      step: '01',
      icon: '💅',
      title: 'Choose Service',
      titleVi: 'Chọn Dịch Vụ',
      desc: 'Pick from our 3 service packages',
      descVi: 'Chọn từ 3 gói dịch vụ của chúng tôi',
    },
    {
      step: '02',
      icon: '🎨',
      title: 'Design Your Nails',
      titleVi: 'Thiết Kế Móng',
      desc: 'Select colors, designs, and customize per finger',
      descVi: 'Chọn màu, thiết kế và tùy chỉnh từng ngón',
    },
    {
      step: '03',
      icon: '📅',
      title: 'Book Appointment',
      titleVi: 'Đặt Lịch Hẹn',
      desc: 'Choose your preferred date and time',
      descVi: 'Chọn ngày và giờ phù hợp',
    },
    {
      step: '04',
      icon: '✨',
      title: 'Enjoy Your Nails',
      titleVi: 'Tận Hưởng Móng Đẹp',
      desc: 'Come in and let us create your dream nails',
      descVi: 'Đến và để chúng tôi tạo ra móng tay trong mơ của bạn',
    },
  ];

  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-neutral-800">
            {lang === 'vi' ? 'Quy Trình Đặt Lịch' : 'How It Works'}
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-3xl shadow-sm">
                {s.icon}
              </div>
              <div className="mb-2 text-xs font-bold text-rose-300">{s.step}</div>
              <h3 className="mb-1 font-bold text-neutral-800">
                {lang === 'vi' ? s.titleVi : s.title}
              </h3>
              <p className="text-sm text-neutral-500">{lang === 'vi' ? s.descVi : s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { t } = useLanguage();
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-400 to-pink-400">
      <div className="mx-auto max-w-2xl text-center text-white">
        <h2 className="text-3xl font-bold">
          {t('hero.title')} {t('hero.title2')}
        </h2>
        <p className="mt-4 text-rose-100">{t('hero.subtitle')}</p>
        <Link
          href="/booking"
          className="mt-8 inline-block rounded-full bg-white px-10 py-4 text-base font-bold text-rose-500 shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
        >
          💅 {t('hero.cta')}
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <HeroSection />
      <ServicesSection />
      <AdditionalServicesSection />
      <ProcessSection />
      <CTASection />
    </div>
  );
}
