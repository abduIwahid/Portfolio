'use client';

import { useEffect, useRef } from 'react';

/**
 * Quote/statement section — test-portfolio as-is (owner order
 * 2026-12-26): "THE PRACTICE" eyebrow with orange dot, Playfair
 * Display passage with scroll word-by-word dim->bright scrub
 * (exact test rules), "— A.W." signature. Sits after the hero,
 * before featured works, as on test.
 */

const TEXT =
  'For two years I have treated models as claims — each one guilty until the evaluation proves it honest. My work is not made by the machine; it is made with it, questioned at every step, then shipped where real people use it.';

export function Statement() {
  const passageRef = useRef<HTMLParagraphElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const passage = passageRef.current;
    const section = sectionRef.current;
    if (!passage || !section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = Array.from(passage.querySelectorAll<HTMLElement>('.st-word'));

    /* Eyebrow + signature fade reveal, once (test data-fade/reveal). */
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );
    section.querySelectorAll('[data-st-fade]').forEach((el) => io.observe(el));
    const safety = setTimeout(() => {
      section.querySelectorAll('[data-st-fade]').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in-view');
      });
    }, 6000);

    if (reduced) {
      words.forEach((w) => {
        w.style.opacity = '1';
        w.style.transform = 'none';
      });
      return () => {
        io.disconnect();
        clearTimeout(safety);
      };
    }

    /* Word scrub, exact test rules:
       prog = clamp((vh*.92 - top) / (vh*.75)); per word
       wp = clamp(prog*count - i); opacity .18 + wp*.82;
       translateY (1-wp)*.5rem. */
    let ticking = false;
    const scrub = () => {
      ticking = false;
      const r = passage.getBoundingClientRect();
      const prog = Math.min(
        Math.max((window.innerHeight * 0.92 - r.top) / (window.innerHeight * 0.75), 0),
        1,
      );
      words.forEach((w, i) => {
        const wp = Math.min(Math.max(prog * words.length - i, 0), 1);
        w.style.opacity = String(0.18 + wp * 0.82);
        w.style.transform = `translateY(${(1 - wp) * 0.5}rem)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(scrub);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    scrub();
    return () => {
      io.disconnect();
      clearTimeout(safety);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="st-statement" ref={sectionRef}>
      <div className="st-inner">
        <p className="st-eyebrow" data-st-fade>
          The practice
        </p>
        <p className="st-passage" ref={passageRef} aria-label={TEXT}>
          {TEXT.split(' ').map((word, i) => (
            <span key={i} aria-hidden="true">
              <span className="st-word" style={{ '--wi': i } as React.CSSProperties}>
                {word}
              </span>{' '}
            </span>
          ))}
        </p>
        <p className="st-sig" data-st-fade>
          — A.W.
        </p>
      </div>
    </section>
  );
}
