'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { ArrowUpRight } from 'lucide-react';
import { gathering } from '@/lib/gathering';

export default function GatheringEmbed() {
  const { t, en, href } = useLanguage();
  return (
    <div className="gathering-embed">
      <div className="embed-toolbar">
        <p className="embed-status">{t("신청 · 조회 · 수정")}</p>
        <a
          className="embed-external-link"
          href={href(gathering.registrationUrl)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("새 창에서 열기")}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      {en && (
        <details className="registration-help">
          <summary>English guide to the Korean registration form</summary>
          <p>The form is hosted separately. Look for <span lang="ko">신청</span> to register,
            <span lang="ko"> 조회</span> to find a registration, or <span lang="ko">수정</span> to make changes.</p>
          <p><span lang="ko">이름</span> — Name · <span lang="ko">전화번호</span> — Phone number · <span lang="ko">생년월일</span> — Date of birth</p>
          <a href={gathering.contactUrl}>Contact us on KakaoTalk for help</a>
        </details>
      )}

      <iframe
        className="registration-frame"
        src={href(gathering.registrationUrl)}
        title={t("Again 1907 제6차 집회 참가 신청 및 신청 조회·수정")}
        loading="lazy"
      />
    </div>
  );
}
