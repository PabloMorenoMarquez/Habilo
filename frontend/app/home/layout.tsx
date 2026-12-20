import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Profesores particulares en Talavera de la Reina | Habilo',
  description: 'Compara profesores particulares de Talavera de la Reina y escríbeles directamente.',
  alternates: { canonical: '/home' },
  openGraph: {
    title: 'Profesores particulares en Talavera de la Reina | Habilo',
    description: 'Compara profesores particulares de Talavera de la Reina y escríbeles directamente.',
    url: '/home',
    type: 'website',
  },
}

export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}