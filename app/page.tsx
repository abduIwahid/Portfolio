import Link from 'next/link';
import { ArrowUpRight, BookOpen, Download, Github, Linkedin, Mail } from 'lucide-react';
import { projects } from '@/content/projects';
import { articles } from '@/content/articles';
import { profile } from '@/content/profile';
import { ProjectGallery } from '@/components/project-gallery';
import { Reveal } from '@/components/reveal';
import { PrinciplesStack } from '@/components/principles-stack';
import { TextMarquee } from '@/components/text-marquee';
import { ProofStrip } from '@/components/proof-strip';
import { heroCutout } from './hero-image';

const HOME_PROJECT_SLUGS = ['apna-kiryana', 'planbanao', 'medisight-ai', 'digitnet', 'relief-planner'];
const homeProjects = HOME_PROJECT_SLUGS.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);

const PRINCIPLES = [
  { title: 'Measure what matters', body: 'Choose evaluation criteria that reflect the actual problem. A headline metric is a starting point, not a conclusion.' },
  { title: 'Explain the limits', body: 'Show assumptions, weak spots, and the difference between a prototype and a validated system.' },
  { title: 'Ship the whole thing', body: 'Connect notebooks and models to clear interfaces, reproducible workflows, and usable documentation.' },
];

export default function HomePage() {
  return <>
    <section className="hero hero-echo"><div className="container hero-stage">
      <p className="eyebrow hero-eyebrow">AI/ML Developer</p>
      <div className="hero-headline-wrap">
        <h1 className="hero-giant"><span className="hg-mask"><span className="hg-line hg-solid">Make the model.</span></span><span className="hg-mask hg-d2"><span className="hg-line hg-serifline">Question the result.</span></span></h1>
        <span className="hero-portrait" data-cursor="native">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroCutout} alt="" aria-hidden="true" className="hero-cutout" />
        </span>
      </div>

      <p className="hero-copy hero-copy-center">I&apos;m <span className="accent-serif accent-serif-name">Abdul Wahid</span>, a 5th-semester BS Artificial Intelligence student at COMSATS University Islamabad (Attock Campus, CGPA 3.46/4.00) building practical machine-learning systems: explainable models, honest evaluation, and the software around them.</p><div className="hero-actions hero-actions-center"><Link className="button button-primary" href="/projects">Explore selected work <ArrowUpRight size={17} /></Link><a className="button button-secondary" href="/CV.pdf" download>Download CV <Download size={16} /></a></div><div className="hero-socials hero-socials-center"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a></div>
    </div></section>

    <ProofStrip />
    <TextMarquee />

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Projects with a point of view.</h2></div><div><p>Not just a stack of technologies. Each case study explains the problem, the approach, the evidence, and what remains uncertain.</p></div></div></Reveal><ProjectGallery projects={homeProjects} /><div className="pg-more"><Link className="pg-more-link" href="/projects">Explore all projects <ArrowUpRight size={17} /></Link></div></div></section>


    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><p className="eyebrow">Working principles</p><h2>Useful beats impressive-looking.</h2></div><p>My goal is to make work that can be read, questioned, and improved by someone other than its author.</p></div></Reveal><PrinciplesStack principles={PRINCIPLES} /></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><p className="eyebrow">Field notes</p><h2>Writing for better decisions.</h2></div><p>Short, research-informed notes on model evaluation, explainability, and responsible AI engineering.</p></div></Reveal><div className="writing-list">{articles.map((article, index) => <Reveal key={article.slug} className="reveal-auto" delay={(index % 3) * 60}><article className="writing-row"><div className="writing-meta">{article.category}<br />{article.readTime}</div><div className="writing-main"><h3 className="writing-title"><Link href={`/writing/${article.slug}`}>{article.title}</Link></h3><p className="writing-deck">{article.deck}</p></div><Link className="writing-arrow" href={`/writing/${article.slug}`} aria-label={`Read ${article.title}`}><ArrowUpRight size={18} /></Link></article></Reveal>)}</div><div style={{ marginTop: 22 }}><Link className="text-link" href="/writing">Browse all writing <ArrowUpRight size={16} /></Link></div></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="stats-strip"><div className="stat-item"><span className="stat-value">BS AI</span><span className="stat-label">COMSATS, Attock Campus</span></div><div className="stat-item"><span className="stat-value">ML + AI</span><span className="stat-label">Core technical interests</span></div><div className="stat-item"><span className="stat-value">15</span><span className="stat-label">Projects documented here</span></div><div className="stat-item"><span className="stat-value">2026</span><span className="stat-label">ML internship experience</span></div></div></Reveal><p className="fine-print">Project count reflects the currently documented portfolio, not an independent measure of impact. Details and limits are provided on each project page.</p></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="closing-cta"><div><p className="eyebrow">Open to conversations</p><h2>Have a <span className="accent-serif accent-serif-statement">problem</span> worth<br className="desktop-only" /> thinking through?</h2><p>I&apos;m looking for a machine-learning internship for Summer 2027, onsite in Islamabad preferred, and I&apos;m open to research collaboration and thoughtful technical conversation in the meantime.</p></div><div className="closing-actions"><Link className="button button-primary" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link><Link className="button button-secondary" href="/about"><BookOpen size={16} /> More about me</Link></div></div></Reveal></div></section>
  </>;
}
