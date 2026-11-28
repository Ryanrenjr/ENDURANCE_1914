import Link from 'next/link';
import { InteractiveDocumentary } from '@/components/story/interactive-documentary';
import { CinematicHome } from '@/components/story/cinematic-home';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { dictionary, pages, type Section } from '@/lib/i18n';
import type { Locale } from '@/types/expedition';
import { MapPreview } from '@/components/map/map-preview';
export function Foundation({ locale, section }: { locale: Locale; section?: Section }) {
  const t = dictionary(locale); const active = section ? pages.indexOf(section) + 1 : 0;
  return <><a className="skip" href="#main">{t.skip}</a><header className="masthead"><Link prefetch={false} className="brand" href={`/${locale}/`} aria-label="Earth Notes home"><span className="brand-mark" />EARTH NOTES<span className="brand-series">FIELD JOURNAL / 001</span></Link><nav aria-label={locale === 'zh' ? '主导航' : 'Main navigation'}>{['', ...pages].map((path, index) => <Link prefetch={false} key={path} aria-current={index === active ? 'page' : undefined} href={`/${locale}/${path}`}>{t.nav[index]}</Link>)}</nav><Link prefetch={false} className="language" href={`/${locale === 'zh' ? 'en' : 'zh'}/${section ?? ''}`} lang={locale === 'zh' ? 'en' : 'zh'}>{t.language}</Link></header>
  <main id="main">{!section ? <CinematicHome locale={locale} /> : section === 'story' ? <InteractiveDocumentary locale={locale} /> : <><section className="hero"><div className="hero-contour" aria-hidden="true" /><div className="hero-copy"><p className="eyebrow">{t.eyebrow}</p><p className="expedition-name">{t.subtitle}</p><h1>{section ? t.nav[active] : t.title}</h1><p className="intro">{section ? t.placeholder : t.intro}</p><Link prefetch={false} className="text-link" href="#polar-map">{t.enter}<ArrowDown size={17} /></Link></div><div className="hero-margin"><span>1914 — 1916</span><span>THE IMPERIAL TRANS-ANTARCTIC EXPEDITION</span></div>{section === 'about' ? <p className="phase">PHASE 02 FINAL / PHASE 03A RESEARCH</p> : null}</section>
  <section className="map-section" id="polar-map"><div className="section-heading"><div><p className="eyebrow">01 / CARTOGRAPHIC FOUNDATION</p><h2>{t.mapTitle}</h2></div><span className="mono">WGS 84 / SOUTH POLAR</span></div><MapPreview locale={locale} mode="explore" /><p className="map-note">{t.mapNote}</p></section>
  <section className="method" id="methodology"><p className="eyebrow">02 / RESEARCH ETHOS</p><h2>{t.method}</h2><p>{t.methodBody}</p><Link prefetch={false} className="text-link" href={`/${locale}/about`}>{t.nav[5]}<ArrowUpRight size={17}/></Link></section></>}</main><footer><span>EARTH NOTES © {new Date().getUTCFullYear()}</span><span>ENDURANCE 1914</span><span>HISTORICAL / MODERN IMAGERY / SOURCES RECORDED</span></footer></>;
}
