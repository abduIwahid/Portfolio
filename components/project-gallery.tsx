'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/content/projects';
import { shotFallback, shotSrcSet, shotUrl } from './project-shot';

/**
 * Home "Selected work" — expanding panel gallery (owner-approved design,
 * 2026-11-22): collapsed panels are slim strips; the hovered / tapped / focused panel expands to show the live
 * screenshot with its summary, stack and links.
 */
export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const router = useRouter();
  // Which panel was open when the current press began. Touch browsers
  // fire a synthetic mouseenter before the click, so deciding from
  // `active` inside onClick would mistake a first tap (meant to
  // expand) for a second tap (meant to open the case study).
  const pressedActive = useRef(0);
  return (
    <div className="pg-strip">
      {projects.map((project, i) => {
        const isActive = i === active;
        return (
          <article
            key={project.slug}
            className={`pg-panel${isActive ? ' active' : ''}`}
            onMouseEnter={() => setActive(i)}
            onPointerDown={() => { pressedActive.current = active; }}
            onClick={() => {
              if (i === pressedActive.current) router.push(`/projects/${project.slug}`);
              else setActive(i);
            }}
            onFocus={() => setActive(i)}
            tabIndex={0}
            aria-label={`${project.name}: activate to expand`}
          >
            {project.demo && (
              <img
                className="pg-shot"
                src={shotUrl(project.demo, 1240)}
                srcSet={shotSrcSet(project.demo)}
                sizes="(max-width: 768px) 78vw, 990px"
                alt={`Live screenshot of ${project.name}`}
                loading="lazy"
                onError={shotFallback(project.demo)}
              />
            )}
            <div className="pg-scrim" />
            <span className="pg-idx">{String(i + 1).padStart(2, '0')}</span>
            <span className="pg-label" aria-hidden="true">{project.name}</span>
            <div className="pg-pbtns">
              {project.repo && (
                <a
                  className="pg-btn"
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub repository of ${project.name}`}
                  onClick={(event) => event.stopPropagation()}
                >
                  <Github size={15} />
                </a>
              )}
              <Link
                className="pg-btn"
                href={`/projects/${project.slug}`}
                aria-label={`Read the case study of ${project.name}`}
                onClick={(event) => event.stopPropagation()}
              >
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="pg-content">
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <div className="tag-row pg-tags">
                {project.tag && <span className="article-status">{project.tag}</span>}
                {project.stack.slice(0, 4).map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
                {project.stack.length > 4 && <span className="tag more-tag">+{project.stack.length - 4}</span>}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
