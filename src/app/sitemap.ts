import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';

// Add new public pages here. /projects is left out because it redirects home.
const PATHS = [
  '',
  '/about',
  '/calculator',
  '/commercial',
  '/contact',
  '/discover-solar',
  '/industrial',
  '/products',
  '/quote',
  '/residential',
  '/solutions',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
