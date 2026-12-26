'use client';
import { useState } from 'react';

/** Self-hosted project screenshots (2026-12-26): fresh captures in
 *  public/shots/<slug>.jpg, replacing the mShots service whose cached
 *  WhyRisk capture was an error page. Refresh by recapturing the live
 *  site (thum.io wait/10) and overwriting the file. */
export function shotUrl(slug: string) {
  return `/shots/${slug}.jpg`;
}

export function ProjectShot({ slug, demo, name }: { slug: string; demo?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const img = (
    <img
      src={shotUrl(slug)}
      alt={`Screenshot of ${name}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
  if (!demo) return <div className="project-shot">{img}</div>;
  return (
    <a
      className="project-shot"
      href={demo}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open the live site of ${name}`}
    >
      {img}
    </a>
  );
}
