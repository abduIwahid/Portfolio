import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots { const base = 'https://www.abdulwahid.me'; return { rules: { userAgent: '*', allow: '/', disallow: ['/api/'] }, sitemap: `${base.replace(/\/$/, '')}/sitemap.xml` }; }
