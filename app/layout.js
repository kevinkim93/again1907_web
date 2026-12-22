import { getLanguage } from '@/lib/language-server';
import { LanguageProvider } from '@/components/LanguageProvider';
import './globals.css';
import './gathering-fonts.css';
import './language.css';
import GoogleAdsTag from '@/components/GoogleAdsTag';
import LegacySiteShell from '@/components/LegacySiteShell';
import { createPageMetadata, siteUrl, siteName, shareDescription, searchDescription, shareImage } from '@/lib/site-metadata';

const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  verification: { other: { 'naver-site-verification': '88517d28849267343db7a67762a8d4ebfe243295' } },
  title: { default: `${siteName} 공식 사이트 | 2027 제6차 집회`, template: `%s | ${siteName}` },
  description: searchDescription,
  alternates: { canonical: `${siteUrl}/` },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  icons: {
    shortcut: [{ url: `${siteUrl}/icons/again1907-icon-96.png`, type: 'image/png', sizes: '96x96' }],
    apple: [{ url: `${siteUrl}/icons/apple-touch-icon.png`, type: 'image/png', sizes: '180x180' }],
  },
  openGraph: {
    title: '제6차 Again 1907 평양대부흥회',
    description: shareDescription,
    siteName,
    url: `${siteUrl}/`,
    locale: 'ko_KR',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: '제6차 Again 1907 평양대부흥회',
    description: shareDescription,
    images: [shareImage],
  },
};

export async function generateMetadata() {
  const language = await getLanguage();
  if (!language.en) return metadata;
  const brand = language.t(siteName);
  const page = createPageMetadata(language, {
    title: 'Sixth Gathering · 2027',
    description: 'Join us for the 6th Again 1907 Pyongyang Great Revival at Osanri Prayer Mountain, January 25–30, 2027. Find the schedule, speakers, registration and directions.',
    path: '/',
  });
  return { ...metadata, ...page, applicationName: brand, title: { default: page.title.absolute, template: '%s | ' + brand } };
}

export default async function RootLayout({ children }) {
  const { lang } = await getLanguage();
  return <html lang={lang}><body><GoogleAdsTag /><LanguageProvider lang={lang}><LegacySiteShell>{children}</LegacySiteShell></LanguageProvider></body></html>;
}
