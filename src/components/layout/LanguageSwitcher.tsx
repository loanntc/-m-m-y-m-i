'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full border border-rose-200 bg-white/80 p-1 text-sm shadow-sm backdrop-blur-sm">
      <button
        onClick={() => setLang('vi')}
        className={`rounded-full px-3 py-1 font-medium transition-all ${
          lang === 'vi' ? 'bg-rose-400 text-white shadow-sm' : 'text-rose-500 hover:bg-rose-50'
        }`}
        aria-label="Tiếng Việt"
      >
        🇻🇳 VI
      </button>
      <button
        onClick={() => setLang('en')}
        className={`rounded-full px-3 py-1 font-medium transition-all ${
          lang === 'en' ? 'bg-rose-400 text-white shadow-sm' : 'text-rose-500 hover:bg-rose-50'
        }`}
        aria-label="English"
      >
        🇬🇧 EN
      </button>
    </div>
  );
}
