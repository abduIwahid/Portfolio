import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { getProject, projects } from '@/content/projects';
import { VisitPill } from '@/components/visit-pill';
import { ProjectShot } from '@/components/project-shot';

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
function metaDescription(summary: string): string {
  const sentences = summary.split(/(?<=[.!?])\s+/);
  let description = '';
  for (const sentence of sentences) {
    const next = description ? `${description} ${sentence}` : sentence;
    if (next.length > 160) break;
    description = next;
  }
  if (!description) {
    const cut = summary.slice(0, 157);
    description = `${cut.slice(0, cut.lastIndexOf(' '))}...`;
  }
  return description;
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const project = getProject(slug);
  if (!project) return { title: 'Project not found' };
  const description = metaDescription(project.summary);
  const title = `${project.name} · Case Study`;
  const url = `/projects/${project.slug}`;
  const images = [{ url: 'https://www.abdulwahid.me/og-card.png', width: 2400, height: 1260, alt: 'Abdul Wahid · AI/ML Developer' }];
  return { title: project.name, description, alternates: { canonical: url }, openGraph: { type: 'article', url, siteName: 'Abdul Wahid', title, description, images }, twitter: { card: 'summary_large_image', title, description, images: ['https://www.abdulwahid.me/og-card.png'] } };
}
export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const project = getProject(slug); if (!project) notFound();
  const related = projects.filter((item) => item.slug !== project.slug && (item.category === project.category || item.stack.some((tech) => project.stack.includes(tech)))).slice(0, 2);
  return <>
    <section className="case-hero"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/projects">Projects</Link><span>/</span><span>{project.name}</span></div><p className="eyebrow">Case study, {project.category}</p><h1>{project.name}<br /><span style={{ color: 'var(--muted)', fontSize: '0.48em', letterSpacing: '0' }}>{project.kind}</span></h1><p className="case-deck">{project.summary}</p><div className="case-meta">{project.tag && <span className="article-status">{project.tag}</span>}<span>{project.status}</span><span>{project.category}</span></div><div className="case-actions"><Link className="button button-secondary" href="/projects"><ArrowLeft size={15} /> All projects</Link><div className="case-actions-side">{project.repo && <a className="case-icon-btn" href={project.repo} target="_blank" rel="noreferrer" aria-label={`GitHub repository of ${project.name}`}><Github size={18} /></a>}{project.demo && <VisitPill href={project.demo} name={project.name} />}</div></div><ProjectShot slug={project.slug} demo={project.demo} name={project.name} /></div></section>
    <section className="section"><div className="container case-layout"><div className="case-content">
      <section className="case-section"><p className="eyebrow">Context</p><h2>The problem</h2><p>{project.problem}</p><p><strong>My role:</strong> {project.role}</p></section>
      <section className="case-section"><p className="eyebrow">Implementation</p><h2>How it works</h2>{project.approach.map((step) => <div key={step.title} style={{ marginTop: 22 }}><h3 style={{ margin: 0, fontSize: 17, letterSpacing: '-.03em' }}>{step.title}</h3><p>{step.body}</p></div>)}<h3 style={{ marginTop: 28, fontSize: 15 }}>Implementation highlights</h3><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section className="case-section"><p className="eyebrow">Evidence</p><h2>What can be verified</h2><p>The points below summarize the public repository and owner-provided CV where noted. Read the source for implementation details and the evaluation setup before drawing further conclusions.</p><div className="evidence-list">{project.evidence.map((item) => <div className="evidence-item" key={item.label}><span>{item.label}</span><strong>{item.value}</strong><p>{item.note}</p></div>)}</div></section>
      <section className="case-section"><p className="eyebrow">Boundaries</p><h2>Limitations and next questions</h2><ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul><div className="case-note">Evidence-first note: a live demo demonstrates an interface and workflow; it does not by itself validate model quality, security, or real-world impact.</div></section>
    </div><aside className="case-sidebar"><h3>Technical overview</h3><div className="sidebar-stack">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div><div className="sidebar-divider" /><h3>Project links</h3><p style={{ margin: '0 0 10px', color: 'var(--muted)', fontSize: 12 }}>Inspect the original implementation and, where available, the live application.</p>{project.repo ? <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={15} /></a> : <p style={{ color: 'var(--muted)', fontSize: 11 }}>Project-specific repository link not confirmed.</p>}{project.demo && <p><a className="text-link" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a></p>}<div className="sidebar-divider" /><p style={{ color: 'var(--muted)', fontSize: 11, lineHeight: 1.65 }}>Last content review: 16 December 2026. Details may change as project repositories evolve.</p></aside></div></section>
    {related.length > 0 && <section className="section"><div className="container"><div className="section-heading"><div><p className="eyebrow">Continue exploring</p><h2>Related work.</h2></div></div><div className="related-grid">{related.map((item) => <article className="related-card" key={item.slug}><p className="eyebrow">{item.category}</p><h3><Link href={`/projects/${item.slug}`}>{item.name} <ArrowUpRight size={15} /></Link></h3><p>{item.summary}</p></article>)}</div></div></section>}
  </>;
}
