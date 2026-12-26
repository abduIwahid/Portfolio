'use client';

import { useEffect, useRef } from 'react';
import { heroCutout } from '@/app/hero-image';

/**
 * Home hero — test-portfolio composition in the main theme
 * (owner-approved 2026-12-26): giant ABDUL solid accent / WAHID
 * outlined behind the portrait cut-out, roles stacked left, intro
 * right, starfield dots, mouse parallax, staggered letter rise.
 * Colours come from theme tokens, so light and dark both work;
 * the dark tokens now carry the test palette.
 */

const ROLES = ['AI/ML Developer', 'Builder', 'Student', 'Contrarian'];

function Letters({ word, delay }: { word: string; delay: number }) {
  return (
    <>
      {word.split('').map((ch, i) => (
        <span
          key={i}
          className="hh-ltr"
          style={{ animationDelay: `${delay + i * 55}ms` }}
          aria-hidden="true"
        >
          {ch}
        </span>
      ))}
    </>
  );
}

export function HomeHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const portraitRef = useRef<HTMLImageElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:769px)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    /* Test field: 900 points, opacity .75, 35% orange. Canvas port
       keeps that density/brightness (previous main field was ~130
       dots at .15-.65 opacity — effectively invisible, Wadi). */
    let dots: { x: number; y: number; r: number; d: number; o: number; orange: boolean; ph: number }[] = [];
    let raf = 0;
    /* Particle rotation targets, test values: mx lerps .04 toward
       (clientX/innerWidth - .5) * 1.6, my toward (clientY/innerHeight - .5). */
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const n = Math.min(900, Math.max(320, Math.floor((width * height) / 1300)));
      dots = Array.from({ length: n }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: (Math.random() * 1.7 + 0.8) * dpr,
        d: Math.random() * 0.8 + 0.2,
        o: Math.random() * 0.45 + 0.5,
        orange: Math.random() < 0.35,
        ph: Math.random() * 6.28,
      }));
    };

    const draw = (t: number) => {
      const dark = document.documentElement.dataset.theme === 'dark';
      const base = dark ? '243,241,234' : '23,23,23';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of dots) {
        const tw = reduceMotion ? 1 : 0.75 + 0.25 * Math.sin(t / 900 + p.ph);
        /* Field rotation (test rotY mx*.35 / rotX my*.25) as depth
           parallax: deeper dots travel further with the mouse. */
        const ox = mx * 0.35 * 90 * p.d * dpr;
        const oy = my * 0.25 * 90 * p.d * dpr;
        ctx.beginPath();
        ctx.arc(p.x * canvas.width + ox, p.y * canvas.height + oy, p.r, 0, 6.29);
        ctx.fillStyle = p.orange
          ? `rgba(255,138,61,${Math.min(1, p.o * 1.15) * tw})`
          : `rgba(${base},${p.o * tw})`;
        ctx.fill();
        if (p.r > 2 * dpr) {
          ctx.beginPath();
          ctx.arc(p.x * canvas.width + ox, p.y * canvas.height + oy, p.r * 2.6, 0, 6.29);
          ctx.fillStyle = p.orange
            ? `rgba(255,138,61,${0.1 * tw})`
            : `rgba(${base},${0.08 * tw})`;
          ctx.fill();
        }
      }
    };

    const loop = (t: number) => {
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    /* Test mouse behaviour, exact values: portrait img gets
       rotate = px*3deg, translate = px*14px py*10px, applied
       instantly on pointermove (no lerp); name letters do not
       move with the mouse on test (scroll scrub only, below). */
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 1.6;
      ty = e.clientY / window.innerHeight - 0.5;
      if (fine && portraitRef.current) {
        const px = e.clientX / window.innerWidth - 0.5;
        const py = e.clientY / window.innerHeight - 0.5;
        portraitRef.current.style.rotate = `${px * 3}deg`;
        portraitRef.current.style.translate = `${px * 14}px ${py * 10}px`;
      }
    };

    /* Hero scroll-away scrub, test values: letters spread/rotate/
       fade, portrait scales 1 -> 1.12. */
    const section = sectionRef.current;
    const ltrs = section ? Array.from(section.querySelectorAll<HTMLElement>('.hh-ltr')) : [];
    let scrubTicking = false;
    const heroScrub = () => {
      scrubTicking = false;
      if (!section || reduceMotion) return;
      const prog = Math.min(window.scrollY / Math.max(section.offsetHeight, 1), 1);
      if (prog <= 0) return;
      ltrs.forEach((l, i) => {
        const dir = (i % 5) - 2;
        l.style.animation = 'none';
        l.style.transform = `translate(${dir * prog * 3.2}rem, ${-prog * (2 + (i % 3))}rem) rotate(${dir * prog * 4}deg)`;
        l.style.opacity = String(1 - prog * 0.85);
      });
      if (portraitRef.current) portraitRef.current.style.scale = String(1 + prog * 0.12);
    };
    const onScroll = () => {
      if (!scrubTicking) {
        scrubTicking = true;
        requestAnimationFrame(heroScrub);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (reduceMotion) {
      draw(0);
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      raf = requestAnimationFrame(loop);
    }
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="home-hero" ref={sectionRef}>
      <canvas ref={canvasRef} className="hh-dots" aria-hidden="true" />
      <div className="hh-top">
        <h2 className="hh-roles" aria-label="AI/ML Developer, Builder, Student, Contrarian">
          {ROLES.map((role, i) => (
            <span key={role} className={i === ROLES.length - 1 ? 'hh-role-accent' : undefined}>
              <i style={{ animationDelay: `${i * 90}ms` }}>{role}</i>
            </span>
          ))}
        </h2>
        <p className="hh-desc">
          <strong>I make the model, then question the result.</strong> Explainable ML
          systems, <span className="hh-serif">honest evaluation</span>, and the software
          around them — built and shipped end to end.
        </p>
      </div>
      <h1 ref={nameRef} className="hh-name" aria-label="Abdul Wahid">
        <span className="hh-nline hh-solid">
          <Letters word="ABDUL" delay={100} />
        </span>
        <span className="hh-nline hh-outline">
          <Letters word="WAHID" delay={380} />
        </span>
      </h1>
      <div className="hh-portrait" data-cursor="native">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={portraitRef} src={heroCutout} alt="Abdul Wahid — portrait" />
      </div>
      <div className="hh-melt" aria-hidden="true" />
      <p className="hh-scroll-cue">Scroll to enter</p>
      <p className="hh-avail">Available for work</p>
    </section>
  );
}
