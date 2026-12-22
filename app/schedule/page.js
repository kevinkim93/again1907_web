import { permanentRedirect } from 'next/navigation';

export default async function LegacySchedulePage({ searchParams }) {
  const { lang } = await searchParams;
  permanentRedirect('/gathering/schedule' + (lang === 'ko' || lang === 'en' ? `?lang=${lang}` : ''));
}
