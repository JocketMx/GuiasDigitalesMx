import { envios } from '@/lib/envios'
import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = 'https://guiasdigitales.mx'
  // Omit lastModified until we have real revision dates, independent of build time.
  return ['/', '/blog', '/academia', ...Object.values(envios).map(p => "/" + p.slug), '/documentacion', '/envios-de-perfumes',
    ...blogPosts.map(post => `/blog/${post.id}`),
  ].map(path => ({ url: origin + path }))
}
