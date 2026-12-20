import type { MetadataRoute } from 'next'
import { fetchPublic } from '@/lib/server-api'
import type { SitemapItem } from '@/lib/api'
import { getAllPosts } from '@/lib/blog'
import { RUTA_TEMAS } from '@/lib/temas'
import { temasActivos } from '@/lib/temas-datos'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://habilo.es').replace(/\/+$/, '')

// sitemap.ts se prerenderiza en el build y queda congelado hasta el siguiente
// deploy: `revalidate` no se aplica a esta ruta en Next 16. Se renderiza por
// petición; los fetch internos siguen cacheados 300 s.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const estaticas: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/home`, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/da-clases`, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const [servicios, perfiles, temas] = await Promise.all([
    fetchPublic<SitemapItem[]>('/servicio/sitemap'),
    fetchPublic<SitemapItem[]>('/proveedor/sitemap'),
    temasActivos(),
  ])

  const urlsTemas: MetadataRoute.Sitemap = temas.map((tema) => ({
    url: `${SITE_URL}${RUTA_TEMAS}/${tema.slug}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  const urlsServicios: MetadataRoute.Sitemap = (servicios ?? []).map((servicio) => ({
    url: `${SITE_URL}/home/service/${servicio.id}`,
    lastModified: servicio.fecha_creacion ? new Date(servicio.fecha_creacion) : undefined,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const urlsPerfiles: MetadataRoute.Sitemap = (perfiles ?? []).map((perfil) => ({
    url: `${SITE_URL}/profesores/${perfil.id}`,
    lastModified: perfil.fecha_creacion ? new Date(perfil.fecha_creacion) : undefined,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const urlsBlog: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.fecha}T00:00:00Z`),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...estaticas, ...urlsTemas, ...urlsServicios, ...urlsPerfiles, ...urlsBlog]
}
