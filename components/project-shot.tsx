'use client';
import { useState, type SyntheticEvent } from 'react';

/** Fresh screenshot of a live site, captured on demand by the mShots service.
 *  mShots caches per (URL, width): bumping the width is the cache-bust
 *  lever when a project's site is redesigned (session 25, WhyRisk). */
export function shotUrl(demo: string, width = 1240) {
  return `https://s0.wp.com/mshots/v1/${encodeURIComponent(demo)}?w=${width}`;
}

/** Responsive variants of the same capture. The captured target URL
 *  never changes, only the w parameter, so the existing 1240 capture
 *  stays the cache anchor. Smaller widths are separate mShots
 *  captures: on first request they can 429 or return a placeholder
 *  while generating, so callers pair this with shotFallback. */
export function shotSrcSet(demo: string, widths: number[] = [640, 960, 1240]) {
  return widths.map((w) => `${shotUrl(demo, w)} ${w}w`).join(', ');
}

/** If a smaller variant fails (uncached width, rate limit), fall back
 *  to the long-cached 1240 capture instead of a broken panel. */
export function shotFallback(demo: string) {
  return (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.src.includes('w=1240')) return;
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.src = shotUrl(demo, 1240);
  };
}

export function ProjectShot({ demo, name, width = 820 }: { demo: string; name: string; width?: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <a
      className="project-shot"
      href={demo}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open the live site of ${name}`}
    >
      <img
        src={shotUrl(demo, width)}
        srcSet={shotSrcSet(demo, [640, width, 1240].filter((w, i, a) => a.indexOf(w) === i).sort((a, b) => a - b))}
        sizes="(max-width: 768px) 92vw, 820px"
        alt={`Live screenshot of ${name}`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </a>
  );
}
