import type { CSSProperties } from 'react';

/**
 * Stacking principle cards for the home "Working principles" section.
 *
 * Each card wraps in a CSS-sticky shell (offset by a 14px step per
 * index, 8px on mobile) so a strip of every covered card peeks at the
 * top as the next one stacks over it. Flat by owner order
 * (2026-12-26): no floating shadow, gradient, scale-down or dimming
 * depth effects — the stacking concept only, pure CSS, no client JS.
 */

export type Principle = { title: string; body: string };

export function PrinciplesStack({ principles }: { principles: Principle[] }) {
  return (
    <div className="principles-stack">
      {principles.map((principle, index) => (
        <div
          className="principle-stack-wrap"
          key={principle.title}
          style={{ '--stack-i': index, zIndex: index + 1 } as CSSProperties}
        >
          <article className="principle-stack-card">
            <span className="principle-tick" aria-hidden="true" />
            <h3>{principle.title}</h3>
            <p>{principle.body}</p>
          </article>
        </div>
      ))}
    </div>
  );
}
