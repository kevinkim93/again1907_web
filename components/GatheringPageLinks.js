import { getLanguage } from '@/lib/language-server';
import Link from 'next/link';
import './GatheringDetailPage.css';

export const gatheringPageLinks = [
  { href: '/history', label: '부흥의 역사' },
  { href: '/gathering/schedule', label: '일정' },
  { href: '/gathering/speakers', label: '강사 소개' },
  { href: '/gathering/directions', label: '오시는 길' },
  { href: '/gathering/registration', label: '참가 신청' },
  { href: '/gathering/media', label: '영상·포스터' },
];

export default async function GatheringPageLinks({ currentPath }) {
  const { t, href: local } = await getLanguage();
  return (
    <nav className="page-width gathering-page-links" aria-label={t("사이트 안내")}>
      {gatheringPageLinks.map(({ href, label }) => (
        <Link key={href} href={local(href)} aria-current={currentPath === href ? 'page' : undefined}>{t(label)}</Link>
      ))}
    </nav>
  );
}
