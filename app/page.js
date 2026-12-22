import { LanguageSwitcher } from '@/components/LanguageProvider';
import { getLanguage } from '@/lib/language-server';
import Image from 'next/image';
import { ArrowUpRight, Download } from 'lucide-react';
import CinematicHero from '@/components/CinematicHero';
import GatheringEmbed from '@/components/GatheringEmbed';
import GatheringSchedule from '@/components/GatheringSchedule';
import GatheringPageLinks from '@/components/GatheringPageLinks';
import FloatingGatheringActions from '@/components/FloatingGatheringActions';
import ScrollReveal from '@/components/ScrollReveal';
import { gathering } from '@/lib/gathering';
import { gatheringSpeakers } from '@/lib/gathering-schedule';
import StructuredData from '@/components/StructuredData';
import { homeStructuredData } from '@/lib/site-structured-data';

export default async function HomePage() {
  const { t, en, href: local } = await getLanguage();
  return (
    <div className="gathering-page" id="top">
      <StructuredData data={homeStructuredData({ t, en })} id="gathering-structured-data" />
      <a className="skip-link" href="#gathering">{t("본문 바로가기")}</a>
      <header className="gathering-header">
        <div className="page-width header-inner">
          <a className="wordmark" href="#top" aria-label={t("Again 1907 처음으로")}>Again 1907</a>
          <LanguageSwitcher />
          <nav aria-label={t("주요 메뉴")}>
            <a href={local("/history")}>{t("부흥의 역사")}</a>
            <a href="#gathering">{t("장소")}</a>
            <a href="#schedule">{t("일정")}</a>
            <a href="#speakers">{t("강사 소개")}</a>
            <a className="nav-register" href="#registration">{t("참가 신청")} <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="nav-external" href={gathering.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">YouTube <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("(새 탭)")}</span></a>
          </nav>
        </div>
      </header>
      <main>
        <CinematicHero>
          <div className="hero-layout page-width">
            <div className="hero-copy">
              <p className="hero-edition">{t("제6차")}</p>
              <h1 id="gathering-title">
                <span className="hero-english">Again <span>1907</span></span>
                <span className="hero-korean">{t("평양대")}<span>{t("부흥회")}</span></span>
              </h1>
              <div className="hero-event">
                <p className="hero-date"><time dateTime="2027-01-25">{en ? 'Jan 25' : '2027. 01. 25'} <small>{t("월")}</small></time><span>—</span><time dateTime="2027-01-30">{en ? 'Jan 30, 2027' : '01. 30'} <small>{t("토")}</small></time></p>
                <p className="hero-venue">{t(gathering.venue)}</p>
                <p className="hero-time-note">{t("월요일 오후 3시 등록 시작")}</p>
              </div>
              <a className="button button-light" href="#registration">{t("참가 신청")} <ArrowUpRight size={19} aria-hidden="true" /></a>
            </div>
          </div>
        </CinematicHero>

        <section className="gathering-theme" aria-labelledby="gathering-theme-title">
          <div className="theme-copy">
            <h2 id="gathering-theme-title">
              <span>{t("초자연적인 성령의 역사가")}</span>{' '}
              <span>{t("함께 하시는 부흥집회!")}</span>
            </h2>
            <p className="theme-scripture-reference">{t("주제말씀 · 호세아 6:1")}</p>
            <blockquote className="theme-scripture">
              <p>{t("오라 우리가 여호와께로 돌아가자.")}</p>
              <p>{t("여호와께서 우리를 찢으셨으나 도로 낫게 하실 것이요.")}</p>
              <p>{t("우리를 치셨으나 싸매어 주실 것임이라.")}</p>
            </blockquote>
          </div>
        </section>

        <section className="prayer-section" id="prayer" aria-labelledby="prayer-title">
          <ScrollReveal className="page-width prayer-layout">
            <div className="section-heading"><h2 id="prayer-title">{t("말씀으로 함께 기도합시다")}</h2></div>
            <div className="prayer-copy">
              <p>{t("제6차 집회를 기다리며, 이 말씀으로 날마다 하나님 앞에 함께 나아갑시다. 기도 말씀을 한 파일로 모아 두었으니, 내려받아 함께 읽어 주세요.")}</p>
              <a className="button button-light" href={gathering.prayerScriptures} download="Again1907-제6차-기도말씀.pdf">{t("기도 말씀 다운로드")} <Download size={17} aria-hidden="true" /></a>
              <a className="prayer-preview-link" href={gathering.prayerScriptures} download="Again1907-제6차-기도말씀.pdf">
                <Image src={gathering.prayerScripturesPreview} alt={t("6차 집회 함께 읽는 말씀 첫 장. 하나님께로 돌아오라, 말씀으로 돌아오라.")} width={360} height={540} className="prayer-preview" unoptimized />
              </a>
            </div>
          </ScrollReveal>
        </section>

        <section className="gathering-details" id="gathering" aria-labelledby="details-title">
          <ScrollReveal className="page-width details-layout">
            <div className="details-heading"><h2 id="details-title">{t("장소")}</h2></div>
            <div className="event-information">
              <h3 className="event-venue">{t(gathering.venue)}</h3>
              <p className="event-note">{t(gathering.address)}</p>
              <div className="venue-links">
                <a className="text-link" href={gathering.venueBusUrl} target="_blank" rel="noopener noreferrer">{t("기도원 버스")} <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> {t("· 운행시간 안내 (새 탭)")}</span></a>
                <a className="text-link" href={gathering.mapUrl} target="_blank" rel="noopener noreferrer">{t("카카오맵")} <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> {t("(새 탭)")}</span></a>
              </div>
              <iframe className="venue-map" src={local("/osanri-map.html")} title={t("오산리기도원 위치 · 카카오맵")} loading="lazy" />
            </div>
          </ScrollReveal>
        </section>

        <section className="schedule-section" id="schedule" aria-labelledby="schedule-title">
          <div className="page-width schedule-layout">
            <ScrollReveal className="section-heading schedule-heading">
              <h2 id="schedule-title">{t("일정")}</h2>
            </ScrollReveal>
            <GatheringSchedule />
          </div>
        </section>

        <section className="speakers-section" id="speakers" aria-labelledby="speakers-title">
          <div className="page-width speakers-layout">
            <ScrollReveal className="section-heading"><h2 id="speakers-title">{t("강사 소개")}</h2></ScrollReveal>
            <ul className="speaker-list">
              {gatheringSpeakers.map(({ name, affiliation, photo }, index) => (
                <ScrollReveal as="li" key={t(name)} className="speaker-with-photo" delay={(index % 2) * 60}>
                  <span className="speaker-photo-frame" aria-hidden={photo ? undefined : true}>
                    {photo && <Image src={photo} alt={t(name)} width={128} height={144} className="speaker-photo" unoptimized />}
                  </span>
                  <div className="speaker-description"><h3>{t(name)}</h3>
                  {affiliation && <p>{t(affiliation)}</p>}</div>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="films-section" aria-labelledby="invitation-title">
          <ScrollReveal className="page-width films-layout">
            <div className="section-heading"><h2 id="invitation-title">{t("초청 영상")}</h2></div>
            <iframe className="promo-player" src={gathering.promoEmbedUrl}
              title={t("내래티비 · 제6차 Again 1907 평양대부흥회 초청 영상")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin" loading="lazy" allowFullScreen />
          </ScrollReveal>
        </section>

        <section className="poster-section" id="poster" aria-labelledby="poster-title">
          <div className="page-width poster-layout">
            <ScrollReveal className="poster-copy">
              <h2 id="poster-title">{t("포스터")}</h2>
              <a className="button button-outline" href={gathering.posterDownload} download="Again1907-제6차-확정포스터-A안.png">{t("포스터 다운로드")} <Download size={17} aria-hidden="true" /></a>
            </ScrollReveal>
            <ScrollReveal className="poster-art" delay={80}>
              <figure>
                <a className="poster-image-link" href={gathering.posterDownload} target="_blank" rel="noopener noreferrer" aria-label={t("제6차 Again 1907 포스터 크게 보기 (새 탭)")}>
                  <Image src={gathering.poster} alt={t("제6차 Again 1907 평양대부흥회. 2027년 1월 25일 월요일부터 30일 토요일까지, 오산리기도원.")} width={2108} height={2984} sizes="(max-width: 760px) 86vw, 520px" className="poster-image" unoptimized />
                </a>
              </figure>
            </ScrollReveal>
          </div>
        </section>

        <section className="registration-section" id="registration" aria-labelledby="registration-title">
          <div className="page-width">
            <ScrollReveal className="registration-heading">
              <h2 id="registration-title">{t("참가 신청")}</h2>
            </ScrollReveal>
            <GatheringEmbed />
          </div>
        </section>
      </main>

      <footer className="gathering-footer">
        <div className="page-width footer-main">
          <a className="footer-brand" href="#top"><span className="wordmark">Again1907</span><span className="footer-brand-title">{t("평양대부흥회")}</span></a>
          <a className="footer-contact" href={gathering.contactUrl} target="_blank" rel="noopener noreferrer">{t("카카오톡 문의")} <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> {t("(새 탭)")}</span></a>
        </div>
        <GatheringPageLinks />
        <div className="page-width footer-bottom"><span>{t("2027년 제6차 평양대부흥회")}</span><a href="#top">{t("맨 위로")} <ArrowUpRight size={13} aria-hidden="true" /></a></div>
      </footer>
      <FloatingGatheringActions />
    </div>
  );
}
