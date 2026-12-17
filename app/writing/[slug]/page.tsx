import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { articles, getArticle } from '@/content/articles';
import { getProject } from '@/content/projects';
import { MetricPlayground } from '@/components/metric-playground';
import { FeatureEngineeringVisuals } from '@/components/feature-engineering-visuals';

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article ? {
    title: article.title,
    description: article.deck,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: { title: article.title, description: article.deck, type: 'article', url: `/writing/${article.slug}`, siteName: 'Abdul Wahid', images: [{ url: 'https://www.abdulwahid.me/og-card.png', width: 2400, height: 1260, alt: 'Abdul Wahid · AI/ML Developer' }] },
    twitter: { card: 'summary_large_image', title: article.title, description: article.deck, images: ['https://www.abdulwahid.me/og-card.png'] },
  } : { title: 'Article not found' };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const related = article.projectSlugs.map((projectSlug) => getProject(projectSlug)).filter((project) => project !== undefined);
  const isFeatureEngineering = article.slug === 'feature-engineering-in-machine-learning';
  return (
    <>
      <header className="article-header">
        <div className="container">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/writing">Writing</Link><span>/</span><span>{article.category}</span></div>
          <p className="eyebrow">{article.category}, Technical note</p>
          <h1>{article.title}</h1>
          <p className="article-deck">{article.deck}</p>
          {article.authors && <p className="article-authors">{article.authors}</p>}
          <div className="article-meta"><span>{article.date}</span><span>{article.readTime}</span><span className="article-status">{article.status}</span></div>
        </div>
      </header>
      <section className="section">
        <div className="container article-shell">
          <article className="article-body">
            {isFeatureEngineering && <FeatureEngineeringVisuals />}
            {article.sections.map((section, index) => (
              <section id={`section-${index}`} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.byline && <p className="article-byline">{section.byline}</p>}
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.code && <pre className="article-code"><code>{section.code}</code></pre>}
                {section.figures?.map((figure) => (
                  <figure className="article-figure" key={figure.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={figure.src} alt={figure.alt} loading="lazy" />
                    <figcaption>{figure.caption}</figcaption>
                  </figure>
                ))}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </section>
            ))}
            {article.slug === 'accuracy-is-not-a-model-evaluation-plan' && <MetricPlayground />}
            <section>
              <h2>References and further reading</h2>
              <p>These sources informed the technical framing of this note. Consult the original documentation for full definitions and context.</p>
              <div className="reference-list">
                {article.references.map((reference) => <a href={reference.href} target="_blank" rel="noreferrer" key={reference.href}>{reference.label} <ArrowUpRight size={13} style={{ verticalAlign: 'middle' }} /></a>)}
              </div>
              <div style={{ marginTop: 28 }}><Link className="text-link" href="/writing"><ArrowLeft size={15} /> Back to writing</Link></div>
            </section>
          </article>
          <aside className="article-aside">
            <h3>In this note</h3>
            {article.sections.map((section, index) => <a href={`#section-${index}`} key={section.heading}>{section.heading}</a>)}
            {related.length > 0 && <><h3 style={{ marginTop: 28 }}>Related projects</h3>{related.map((project) => <a key={project.slug} href={`/projects/${project.slug}`}>{project.name} <ArrowUpRight size={13} style={{ verticalAlign: 'middle' }} /></a>)}</>}
          </aside>
        </div>
      </section>
    </>
  );
}
