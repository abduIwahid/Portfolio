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
  const portraitRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let dots: { x: number; y: number; r: number; d: number; o: number; orange: boolean; ph: number }[] = [];
    let raf = 0;
    let mx = 0.5;
    let my = 0.5;
    let tx = 0.5;
    let ty = 0.5;
    let lastNx = 0;
    let lastNy = 0;

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const n = Math.min(220, Math.floor((width * height) / 9000));
      dots = Array.from({ length: n }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: (Math.random() * 1.6 + 0.6) * dpr,
        d: Math.random() * 0.8 + 0.2,
        o: Math.random() * 0.5 + 0.15,
        orange: Math.random() < 0.28,
        ph: Math.random() * 6.28,
      }));
    };

    const draw = (t: number) => {
      const dark = document.documentElement.dataset.theme === 'dark';
      const base = dark ? '243,241,234' : '23,23,23';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of dots) {
        const tw = reduceMotion ? 1 : 0.65 + 0.35 * Math.sin(t / 900 + p.ph);
        ctx.beginPath();
        ctx.arc(
          (p.x + (mx - 0.5) * 0.03 * p.d) * canvas.width,
          (p.y + (my - 0.5) * 0.03 * p.d) * canvas.height,
          p.r,
          0,
          6.29,
        );
        ctx.fillStyle = p.orange
          ? `rgba(255,138,61,${Math.min(1, p.o * 1.4) * tw})`
          : `rgba(${base},${p.o * tw})`;
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;
      draw(t);
      const nx = (mx - 0.5) * -22;
      const ny = (my - 0.5) * -10;
      if (Math.abs(nx - lastNx) > 0.05 || Math.abs(ny - lastNy) > 0.05) {
        lastNx = nx;
        lastNy = ny;
        if (nameRef.current) {
          nameRef.current.style.transform = `translate(${nx}px, calc(5% + ${ny}px))`;
        }
        if (portraitRef.current) {
          portraitRef.current.style.transform = `translateX(calc(-50% + ${(mx - 0.5) * 14}px))`;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth;
      ty = e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);
    if (reduceMotion) {
      draw(0);
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true });
      raf = requestAnimationFrame(loop);
    }
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="home-hero">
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
      <div ref={portraitRef} className="hh-portrait" data-cursor="native">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroCutout} alt="Abdul Wahid — portrait" />
      </div>
      <div className="hh-melt" aria-hidden="true" />
      <p className="hh-scroll-cue">Scroll to enter</p>
      <p className="hh-avail">Available for work</p>
    </section>
  );
}
