import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

/**
 * Proof strip under the hero: three measured results, each linking to
 * its case study where the method and limits are documented. Server
 * component on purpose, so it adds no client JS to the home page.
 * No reveal wrapper: the numbers are visible on first paint even if
 * scroll animations never run.
 */
const PROOF = [
  {
    value: '98.51%',
    name: 'DigitNet',
    detail: <>test <span className="accent-serif">accuracy</span> on MNIST, network written by hand in NumPy</>,
    href: '/projects/digitnet',
  },
  {
    value: '0.8222',
    name: 'WhyRisk',
    detail: <>AUC-ROC on <span className="accent-serif">held-out</span> health records, with SHAP explanations</>,
    href: '/projects/medisight-ai',
  },
  {
    value: '93',
    name: 'Study Hub',
    detail: <>course files serving the <span className="accent-serif">whole</span> FA24-BAI cohort</>,
    href: '/projects/study-hub',
  },
];

export function ProofStrip() {
  return (
    <section className="proof-strip" aria-label="Measured results">
      <div className="container">
        <p className="eyebrow proof-eyebrow">
          <span>The numbers, <span className="accent-serif">measured</span></span>
        </p>
        <div className="proof-grid">
          {PROOF.map((item) => (
            <Link key={item.href} className="proof-item" href={item.href}>
              <span className="proof-value">{item.value}</span>
              <span className="proof-label">
                <span className="proof-name">
                  {item.name}
                  <ArrowUpRight size={15} className="proof-arrow" aria-hidden="true" />
                </span>
                <span className="proof-detail">{item.detail}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
