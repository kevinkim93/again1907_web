import { getLanguage } from '@/lib/language-server';
import Image from 'next/image';
import GatheringDetailPage from '@/components/GatheringDetailPage';
import { gatheringSpeakers } from '@/lib/gathering-schedule';
import { createPageMetadata } from '@/lib/site-metadata';

const path = '/gathering/speakers';

export async function generateMetadata() {
  return createPageMetadata(await getLanguage(), {
    title: '강사 소개',
    description: '제6차 Again 1907 평양대부흥회 강사와 소속 교회 안내. 2027년 1월 25일–30일 오산리기도원에서 열리는 집회의 강사 명단을 확인하세요.',
    path,
  });
}

export default async function SpeakersPage() {
  const { t } = await getLanguage();
  return (
    <GatheringDetailPage title={t("강사 소개")} path={path} intro={t("2027년 1월 25일(월)–30일(토) · 오산리기도원")}>
      <ul className="speaker-list detail-speakers">
        {gatheringSpeakers.map(({ name, affiliation, photo }) => (
          <li key={t(name)} className="speaker-with-photo">
            <span className="speaker-photo-frame" aria-hidden={photo ? undefined : true}>
              {photo && <Image src={photo} alt={t(name)} width={128} height={144} className="speaker-photo" unoptimized />}
            </span>
            <div className="speaker-description">
              <h2>{t(name)}</h2>
              {affiliation && <p>{t(affiliation)}</p>}
            </div>
          </li>
        ))}
      </ul>
    </GatheringDetailPage>
  );
}
