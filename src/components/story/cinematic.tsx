'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ScrollSequence({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        root.current?.querySelectorAll<HTMLElement>('.cinematic-scene').forEach(scene => {
          if (scene.classList.contains('unknown-scene')) {
            gsap.fromTo(scene.querySelector('h1'), { letterSpacing: '.09em', opacity: .25 }, { letterSpacing: '.015em', opacity: 1, duration: 1.3 });
            gsap.fromTo(scene.querySelector('.hero-year'), { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 1, delay: .5 });
          }
          const camera = scene.querySelector('.camera-plane');
          if (camera) gsap.fromTo(camera, { scale: 1.02, yPercent: -2 }, { scale: 1.14, yPercent: 4, ease: 'none', scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true } });
          const haze = scene.querySelector('.foreground-haze');
          if (haze) gsap.fromTo(haze, { yPercent: -6 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true } });
          const reveal = scene.querySelector('.text-reveal');
          // Keep glyphs and sticky containers intact. Only move the text inside the shot.
          if (reveal) gsap.fromTo(reveal, { y: 16 }, { y: 0, ease: 'none', scrollTrigger: { trigger: scene.closest('.shot-runway'), start: 'top 85%', end: 'top 20%', scrub: true } });
          const plate = scene.querySelector('.archive-plate');
          const photo = plate?.querySelector('img');
          if (photo && !plate?.querySelector('.historical-montage')) gsap.fromTo(photo, { scale: 1 }, { scale: 1.07, ease: 'none', scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true } });
          if (plate && !plate.querySelector('.historical-montage')) gsap.fromTo(plate, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', scrollTrigger: { trigger: scene, start: 'top 70%', end: 'top 10%', scrub: true } });
        });
      }, root);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);
  return <div ref={root} className="scroll-sequence">{children}</div>;
}
export function ChapterProgress({ names, label }: { names: string[]; label: string }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
    let frame = 0;
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => {
      const anchor = innerHeight * 0.45;
      const current = scenes.findIndex(scene => { const rect = scene.getBoundingClientRect(); return rect.top <= anchor && rect.bottom > anchor; });
      if (current >= 0) setActive(current);
    }); };
    update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <nav className="chapter-progress" aria-label={label}>{names.map((name, i) => <a key={name} href={`#scene-${i + 1}`} aria-current={active === i ? 'step' : undefined}><span>0{i + 1}</span><span className="chapter-name">{name}</span></a>)}</nav>;
}
export function CinematicScene({ index, children, className = '' }: { index: number; children: React.ReactNode; className?: string }) { return <section id={`scene-${index + 1}`} data-scene={index} className={`shot-runway ${className.includes('begin-scene') ? 'last-runway' : ''}`}><div className={`cinematic-scene ${className}`}>{children}</div></section>; }
export function FilmGrain() { return <div className="film-grain" aria-hidden="true" />; }
export function TextReveal({ children }: { children: React.ReactNode }) { return <div className="text-reveal">{children}</div>; }
export function ScrollIndicator({ label }: { label: string }) { return <a href="#scene-2" className="scroll-indicator"><span>{label}</span><span aria-hidden="true">↓</span></a>; }
