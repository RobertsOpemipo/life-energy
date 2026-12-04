import type { MetadataRoute } from 'next';
import { articles, navLinks, projects, site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...navLinks.map((l) => l.href), '/colophon'];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path === '/' ? '' : path}`, priority: path === '/' ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, priority: 0.6 })),
    ...articles.map((a) => ({ url: `${site.url}/blog/${a.slug}`, priority: 0.6 })),
  ];
}
