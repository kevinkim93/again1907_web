import { getLanguage } from '@/lib/language-server';
import { createPageMetadata } from '@/lib/site-metadata';

export async function generateMetadata() {
  const language = await getLanguage();
  return {
    ...createPageMetadata(language, {
      title: '이전 신청 조회',
      description: language.en ? 'Find or edit your registration for a previous Again 1907 gathering.' : '이전 집회 신청 내역 조회 및 수정',
      path: '/lookup',
    }),
    robots: { index: false, follow: false },
  };
}

export default function LookupLayout({ children }) {
  return children;
}
