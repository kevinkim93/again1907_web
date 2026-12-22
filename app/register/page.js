import { permanentRedirect } from 'next/navigation';

export default async function LegacyRegisterPage({ searchParams }) {
  const { lang } = await searchParams;
  permanentRedirect('/gathering/registration' + (lang === 'ko' || lang === 'en' ? `?lang=${lang}` : ''));
}
