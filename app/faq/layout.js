import { getLanguage } from '@/lib/language-server';
import { createPageMetadata } from '@/lib/site-metadata';

export async function generateMetadata() {
  const language = await getLanguage();
  return {
    ...createPageMetadata(language, {
      title: '이전 집회 FAQ',
      description: language.en ? 'Frequently asked questions about a previous Again 1907 gathering.' : '이전 집회 자주 묻는 질문',
      path: '/faq',
    }),
    robots: { index: false, follow: false },
  };
}

export default function FAQLayout({ children }) {
  return children;
}
