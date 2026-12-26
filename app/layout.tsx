import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Anton, Archivo, Instrument_Serif, Playfair_Display } from 'next/font/google';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { IntroLoader } from '@/components/intro-loader';
import { CustomCursor } from '@/components/custom-cursor';
import { MagneticButtons } from '@/components/magnetic-buttons';
import { SmoothScroll } from '@/components/smooth-scroll';
import { ScrollProgress } from '@/components/scroll-progress';
import { BackToTop } from '@/components/back-to-top';

const siteUrl = 'https://www.abdulwahid.me';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Abdul Wahid · AI/ML Developer', template: '%s · Abdul Wahid' },
  description: 'Abdul Wahid: AI/ML developer and BS Artificial Intelligence student at COMSATS Attock. Explainable AI, MLOps and evidence-first ML projects, documented live.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title: 'Abdul Wahid · AI/ML Developer', description: 'Abdul Wahid: AI/ML developer and BS Artificial Intelligence student at COMSATS Attock. Explainable AI, MLOps and evidence-first ML projects, documented live.', siteName: 'Abdul Wahid', images: [{ url: 'https://www.abdulwahid.me/og-card.png', width: 2400, height: 1260, alt: 'Abdul Wahid · AI/ML Developer' }] },
  twitter: { card: 'summary_large_image', title: 'Abdul Wahid · AI/ML Developer', description: 'Abdul Wahid: AI/ML developer and BS Artificial Intelligence student at COMSATS Attock. Explainable AI, MLOps and evidence-first ML projects, documented live.', images: ['https://www.abdulwahid.me/og-card.png'] },
  icons: { icon: '/icons/favicon.png', shortcut: '/icons/favicon.png', apple: '/icons/favicon.png' }, manifest: '/manifest.webmanifest',
  verification: { google: '124602Qsd3dsa2VJZU5U6LBW-0LsmzkFI3Tg0nFkvnQ' }
};
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7f7f5' }, { media: '(prefers-color-scheme: dark)', color: '#171717' }], colorScheme: 'light dark' };
const displayFont = Anton({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' });
const bodyFont = Archivo({ weight: ['400', '500', '600', '700', '800'], subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serifFont = Instrument_Serif({ weight: '400', style: 'italic', subsets: ['latin'], variable: '--font-serif', display: 'swap' });
const playfairFont = Playfair_Display({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-playfair', display: 'swap' });

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Abdul Wahid',
  url: 'https://www.abdulwahid.me',
  email: 'mailto:contact@abdulwahid.me',
  jobTitle: 'AI/ML Developer',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'COMSATS University Islamabad, Attock Campus' },
  knowsAbout: ['Machine Learning', 'Explainable AI', 'MLOps', 'Model Evaluation'],
  sameAs: ['https://github.com/abduIwahid', 'https://www.linkedin.com/in/abdu1wahid'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light" suppressHydrationWarning className={`${displayFont.variable} ${bodyFont.variable} ${serifFont.variable} ${playfairFont.variable}`}><head><script dangerouslySetInnerHTML={{ __html: "(function(){try{var t=window.localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();" }} /></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} /><CustomCursor /><MagneticButtons /><SmoothScroll /><ScrollProgress /><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main">{children}</main><SiteFooter /><BackToTop /><IntroLoader /></body></html>;
}
