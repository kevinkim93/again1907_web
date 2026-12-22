'use client';

import { createContext, useContext, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { languageFor } from '@/lib/language';

const LanguageContext = createContext(languageFor('ko'));
const key = 'again1907-lang';

function remember(lang) {
  try { localStorage.setItem(key, lang); } catch { /* Private browsing */ }
  try {
    document.cookie = `${key}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
  } catch { /* The URL also works when cookies are disabled. */ }
}

function changeLanguage(lang, replace = false) {
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  remember(lang);
  if (replace) window.location.replace(url);
  else window.location.assign(url);
}

export function LanguageProvider({ lang, children }) {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith('/admin')) return;
    const query = new URLSearchParams(window.location.search).get('lang');
    if (query !== 'en' && query !== 'ko') {
      let saved;
      try { saved = localStorage.getItem(key); } catch { /* Use server preference */ }
      if ((saved === 'ko' || saved === 'en') && saved !== lang) {
        changeLanguage(saved, true);
        return;
      }
    }
    remember(lang);
  }, [lang, path]);

  return <LanguageContext.Provider value={languageFor(lang)}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageSwitcher() {
  const { lang, en } = useLanguage();
  return (
    <div className="language-switch" role="group" aria-label={en ? 'Language' : '언어 선택'}>
      {['ko', 'en'].map(code => (
        <button key={code} type="button" lang={code} aria-label={code === 'ko' ? '한국어' : 'English'}
          aria-pressed={lang === code} onClick={() => lang !== code && changeLanguage(code)}>
          {code === 'ko' ? 'KR' : 'EN'}
        </button>
      ))}
    </div>
  );
}
