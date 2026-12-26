import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { GitHubSnapshot } from '@/components/github-snapshot';
import { StackBand } from '@/components/stack-band';
import { Reveal } from '@/components/reveal';
import { heroCutout } from '../hero-image';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Abdul Wahid: BS AI student at COMSATS Attock (CGPA 3.46), ML intern at Ezitech Institute, focused on explainable AI, model evaluation and MLOps.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <>
    <section className="ab-landing ab-dossier"><div className="ab-wrap">
      <div className="ab-filebar"><span>FILE — <b>ABOUT / ABDUL WAHID</b></span><span className="ab-filebar-status">STATUS: OPEN TO WORK</span><span>ATTOCK · PK</span></div>
      <div className="ab-grid">
        <figure className="ab-portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroCutout} alt="Abdul Wahid" />
          <figcaption><span>SUBJECT</span><b>AW—024</b></figcaption>
        </figure>
        <div className="ab-copy">
          <h1 className="ab-heading">Curious about the <em>model.</em><br />Serious about the <em>system.</em></h1>
          <p className="ab-summary">{profile.summary}</p>
          <dl className="ab-rows">
            <div><dt>Based</dt><dd>Attock · Pakistan</dd><span>01</span></div>
            <div><dt>Degree</dt><dd>BS Artificial Intelligence — COMSATS Attock</dd><span>02</span></div>
            <div><dt>CGPA</dt><dd>3.46 / 4.00</dd><span>03</span></div>
            <div><dt>Internship</dt><dd>ML Intern — Ezitech Institute</dd><span>04</span></div>
          </dl>
          <div className="ab-actions">
            <Link className="ab-btn ab-btn-solid" href="/projects">EXPLORE WORK <ArrowUpRight size={15} /></Link>
            <a className="ab-btn" href="/CV.pdf" download>DOWNLOAD CV <Download size={15} /></a>
            <nav className="ab-socials" aria-label="Social links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} /> github</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> linkedin</a><a href={`mailto:${profile.email}`}><Mail size={15} /> email</a></nav>
          </div>
        </div>
      </div>
    </div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="stats-strip"><div className="stat-item"><span className="stat-value">BS AI</span><span className="stat-label">COMSATS, Attock Campus</span></div><div className="stat-item"><span className="stat-value">ML + AI</span><span className="stat-label">Core technical interests</span></div><div className="stat-item"><span className="stat-value">15</span><span className="stat-label">Projects documented here</span></div><div className="stat-item"><span className="stat-value">2026</span><span className="stat-label">ML internship experience</span></div></div></Reveal><p className="fine-print">Project count reflects the currently documented portfolio, not an independent measure of impact. Details and limits are provided on each project page.</p></div></section>

    <StackBand />

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><p className="eyebrow">What I care about</p><h2>Good engineering makes technical work easier to trust.</h2></div><p>I like projects where mathematical thinking meets practical implementation: define the task, build a sensible baseline, inspect errors, and explain the result without overselling it.</p></div></Reveal><div className="principles-grid focus-grid">{profile.focus.map((item, index) => <Reveal key={item} delay={index * 90}><article className="principle-card"><h3>{item}</h3></article></Reveal>)}</div></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><h2>Experience</h2></div></div></Reveal><div className="exp-list">{profile.experience.map((item, index) => <Reveal key={item.title} delay={index * 90}><article className="exp-item"><div className="exp-identity"><h3 className="exp-company">{item.organization.split(' (')[0]}</h3><p className="exp-tagline">Healthcare ML · Explainable AI</p><p className="exp-period">{item.period}</p><div className="exp-metrics"><div className="exp-metric"><span className="exp-metric-label">Best AUC-ROC</span><span className="exp-metric-value">0.83</span></div><div className="exp-metric"><span className="exp-metric-label">Healthcare datasets</span><span className="exp-metric-value">7</span></div></div></div><div className="exp-meta"><div className="exp-meta-grid"><div className="exp-field"><span className="exp-field-label">Position</span><span className="exp-field-value">{item.title}</span></div><div className="exp-field"><span className="exp-field-label">Location</span><span className="exp-field-value">{item.location}</span></div><div className="exp-field"><span className="exp-field-label">Organization</span><span className="exp-field-value">{item.organization}</span></div><div className="exp-field"><span className="exp-field-label">Platform</span><a className="exp-field-value exp-platform" href="https://github.com/abduIwahid/WhyRisk" target="_blank" rel="noreferrer">github.com/abduIwahid/WhyRisk <ArrowUpRight size={12} /></a></div></div><div className="exp-stack"><span className="exp-field-label">Key stack</span><div className="exp-chips">{['Python', 'LightGBM', 'scikit-learn', 'SHAP', 'MLflow', 'FastAPI'].map((tech) => <span className="exp-chip" key={tech}>{tech}</span>)}</div></div></div><div className="exp-desc">{item.details.map((detail) => <p key={detail}>{detail}</p>)}{item.organization.startsWith('Ezitech') && <a className="text-link" href="https://github.com/abduIwahid/WhyRisk" target="_blank" rel="noreferrer">Review project evidence <ArrowUpRight size={14} /></a>}</div></article></Reveal>)}</div></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><h2>Education</h2></div></div></Reveal><div className="exp-list">{profile.educationHistory.map((item, index) => <Reveal key={item.title} delay={index * 90}><article className="exp-item"><div className="exp-identity"><h3 className="exp-company">{item.organization.split(' · ')[0]}</h3><p className="exp-tagline">{item.title}</p><p className="exp-period">{item.period}</p><div className="exp-metrics">{item.title.startsWith('BS') ? <div className="exp-metric"><span className="exp-metric-label">CGPA / 4.00</span><span className="exp-metric-value">3.46</span></div> : <div className="exp-metric"><span className="exp-metric-label">ICS marks · 827 / 1100</span><span className="exp-metric-value">75.2%</span></div>}</div></div><div className="exp-meta"><div className="exp-meta-grid"><div className="exp-field"><span className="exp-field-label">Program</span><span className="exp-field-value">{item.title}</span></div><div className="exp-field"><span className="exp-field-label">Institution</span><span className="exp-field-value">{item.organization}</span></div><div className="exp-field"><span className="exp-field-label">Campus</span><span className="exp-field-value">{item.organization.includes('Attock Campus') ? 'Attock Campus' : 'ARF Kamra'}</span></div><div className="exp-field"><span className="exp-field-label">Status</span><span className="exp-field-value">{item.title.startsWith('BS') ? 'In progress · 5th semester' : 'Completed'}</span></div></div></div><div className="exp-desc"><p>{item.detail}</p></div></article></Reveal>)}</div></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><h2>Credentials</h2></div></div></Reveal><div className="exp-list">{profile.credentials.map((item, index) => <Reveal key={item.title} delay={index * 90}><article className="exp-item exp-item-slim"><div className="exp-identity"><h3 className="exp-company exp-company-sm">{item.title}</h3><p className="exp-tagline">{item.issuer}</p><p className="exp-period">{item.period}</p></div><div className="exp-meta"><div className="exp-meta-grid exp-meta-grid-3"><div className="exp-field"><span className="exp-field-label">Issuer</span><span className="exp-field-value">{item.issuer}</span></div><div className="exp-field"><span className="exp-field-label">Issued</span><span className="exp-field-value">{item.period}</span></div><div className="exp-field"><span className="exp-field-label">Verification</span><a className="exp-field-value exp-platform" href={item.verify} target="_blank" rel="noopener noreferrer">Verify certificate <ArrowUpRight size={12} /></a></div></div></div></article></Reveal>)}</div></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><h2>Community</h2></div></div></Reveal><div className="exp-list">{profile.activities.map((item, index) => <Reveal key={item.organization} delay={index * 90}><article className="exp-item exp-item-slim"><div className="exp-identity"><h3 className="exp-company exp-company-sm">{item.organization.split(' · ')[0]}</h3><p className="exp-tagline">{item.title}</p><p className="exp-period">{item.period}</p></div><div className="exp-meta"><div className="exp-meta-grid exp-meta-grid-3"><div className="exp-field"><span className="exp-field-label">Role</span><span className="exp-field-value">{item.title}</span></div><div className="exp-field"><span className="exp-field-label">Organization</span><span className="exp-field-value">{item.organization}</span></div>{'proof' in item && item.proof && <div className="exp-field"><span className="exp-field-label">Evidence</span><a className="exp-field-value exp-platform" href={item.proof} target="_blank" rel="noopener noreferrer">Participation certificate <ArrowUpRight size={12} /></a></div>}</div></div></article></Reveal>)}</div></div></section>

    <section className="section"><div className="container"><Reveal className="reveal-auto"><div className="section-heading"><div><h2>Open-source footprint</h2></div></div></Reveal><Reveal className="reveal-auto"><GitHubSnapshot /></Reveal></div></section>
  </>;
}
