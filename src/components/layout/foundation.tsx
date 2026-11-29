import Link from 'next/link';
import { InteractiveDocumentary } from '@/components/story/interactive-documentary';
import { CinematicHome } from '@/components/story/cinematic-home';
import { dictionary, pages, type Section } from '@/lib/i18n';
import type { Locale } from '@/types/expedition';
import { PublicExplorer } from '@/components/map/public-explorer';
import { PublicInformation } from './public-information';
import { PublicLanguageSwitch } from './public-language-switch';
export function Foundation({ locale, section }: { locale: Locale; section?: Section }) {
  const t = dictionary(locale); const active = section ? pages.indexOf(section) + 1 : 0;
  return <><a className="skip" href="#main">{t.skip}</a><header className={`masthead ${section === 'story' ? 'story-masthead' : ''}`}><Link prefetch={false} className="brand" href={`/${locale}/`} aria-label="Earth Notes home"><span className="brand-mark" />EARTH NOTES<span className="brand-series">FIELD JOURNAL / 001</span></Link><nav aria-label={locale === 'zh' ? '主导航' : 'Main navigation'}>{['', ...pages].map((path, index) => <Link prefetch={false} key={path} aria-current={index === active ? 'page' : undefined} href={`/${locale}/${path}`}>{t.nav[index]}</Link>)}</nav><PublicLanguageSwitch locale={locale} section={section} label={t.language} /></header>
  <main id="main">{!section ? <CinematicHome locale={locale} /> : section === 'story' ? <InteractiveDocumentary locale={locale} /> : section === 'explore' ? <PublicExplorer locale={locale} /> : <PublicInformation locale={locale} section={section} />}</main><footer><span>EARTH NOTES © {new Date().getUTCFullYear()}</span><span>ENDURANCE 1914</span><a href={'/'+locale+'/about/'}>{locale === 'zh' ? '来源、版权与许可' : 'Sources, rights and licences'}</a></footer></>;
}
