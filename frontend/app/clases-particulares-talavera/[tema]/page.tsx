import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { EnlacesTemas } from "@/components/enlaces-temas"
import Navbar from "@/components/navbar"
import ServiceCard from "@/components/service-card"
import { Button } from "@/components/ui/button"
import type { ServicioBackend } from "@/lib/api"
import { mapServicioParaTarjeta } from "@/lib/service-mapper"
import { MINIMO_PROFESORES, RUTA_TEMAS, buscarTema, profesoresDeTema } from "@/lib/temas"
import { cargarDatosTemas, temasActivos } from "@/lib/temas-datos"

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://habilo.es").replace(/\/+$/, "")

type TemaPageProps = { params: Promise<{ tema: string }> }

// «inglés» y «matemáticas» van en minúscula dentro de una frase; las etapas, no.
function enFrase(nombre: string, slug: string): string {
  return slug === "ingles" || slug === "matematicas" ? nombre.toLowerCase() : nombre
}

export async function generateMetadata({ params }: TemaPageProps): Promise<Metadata> {
  const tema = buscarTema((await params).tema)
  if (!tema) {
    return { title: "Página no encontrada | Habilo", robots: { index: false, follow: false } }
  }

  const { anuncios, perfiles } = await cargarDatosTemas()
  const { total } = profesoresDeTema(tema.slug, anuncios, perfiles)
  const title = `Clases particulares de ${enFrase(tema.nombre, tema.slug)} en Talavera | Habilo`
  const url = `${SITE_URL}${RUTA_TEMAS}/${tema.slug}`

  return {
    title,
    description: tema.descripcion,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: tema.descripcion,
      url,
      siteName: "Habilo",
      locale: "es_ES",
      type: "website",
    },
    robots: { index: total >= MINIMO_PROFESORES, follow: true },
  }
}

function Tarjetas({ anuncios }: { anuncios: ServicioBackend[] }) {
  return (
    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {anuncios.map((anuncio) => (
        <ServiceCard key={anuncio.id} service={mapServicioParaTarjeta(anuncio)} />
      ))}
    </div>
  )
}

export default async function TemaPage({ params }: TemaPageProps) {
  const tema = buscarTema((await params).tema)
  if (!tema) notFound()

  const [{ anuncios, perfiles }, activos] = await Promise.all([cargarDatosTemas(), temasActivos()])
  const { cercanos, online, total, precioDesde, haySinCiudad } = profesoresDeTema(
    tema.slug,
    anuncios,
    perfiles
  )
  const materia = enFrase(tema.nombre, tema.slug)
  const h1 = `Clases particulares de ${materia} en Talavera de la Reina`

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: h1,
        item: `${SITE_URL}${RUTA_TEMAS}/${tema.slug}`,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />

      <main>
        <section className="bg-primary px-4 py-12 text-primary-foreground md:py-16">
          <div className="mx-auto max-w-5xl">
            <h1 className="max-w-3xl text-3xl font-bold text-balance md:text-4xl">{h1}</h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">{tema.entradilla}</p>
            {total > 0 && (
              <p className="mt-4 font-semibold">
                {total === 1 ? "1 profesor" : `${total} profesores`}
                {precioDesde !== null &&
                  ` · desde ${precioDesde.toLocaleString("es-ES")} € la hora`}
              </p>
            )}
          </div>
        </section>

        <div className="mx-auto max-w-[66rem] space-y-14 px-4 py-12">
          {total === 0 && (
            <p className="text-lg text-muted-foreground">
              Ahora mismo no hay profesores de {materia} con el perfil público. Puedes mirar el
              resto de anuncios en el buscador.
            </p>
          )}

          {cercanos.length > 0 && (
            <section aria-labelledby="profesores">
              <h2 id="profesores" className="text-2xl font-bold text-foreground">
                Profesores de {materia}
              </h2>
              {haySinCiudad && (
                <p className="mt-2 text-muted-foreground">
                  Algún profesor no indica su ciudad. Pregúntale por la zona antes de acordar la
                  clase.
                </p>
              )}
              <Tarjetas anuncios={cercanos} />
            </section>
          )}

          {online.length > 0 && (
            <section aria-labelledby="online">
              <h2 id="online" className="text-2xl font-bold text-foreground">
                Clases online
              </h2>
              <p className="mt-2 text-muted-foreground">
                Profesores de fuera de Talavera que dan clase por internet.
              </p>
              <Tarjetas anuncios={online} />
            </section>
          )}

          <Button asChild size="lg">
            <Link href="/home">Ver todos los profesores</Link>
          </Button>

          <div className="max-w-2xl space-y-10">
            {tema.apartados.map((apartado) => (
              <section key={apartado.titulo}>
                <h2 className="text-2xl font-bold text-balance text-foreground">
                  {apartado.titulo}
                </h2>
                {apartado.parrafos.map((parrafo) => (
                  <p key={parrafo} className="mt-3 leading-relaxed text-muted-foreground">
                    {parrafo}
                  </p>
                ))}
              </section>
            ))}
            <p className="text-muted-foreground">
              ¿Dudas con el precio? Lee{" "}
              <Link
                href="/blog/precio-clases-particulares-talavera"
                className="font-medium text-primary underline underline-offset-4"
              >
                cuánto cuestan las clases particulares en Talavera
              </Link>
              .
            </p>
          </div>

          <EnlacesTemas
            temas={activos.filter((otro) => otro.slug !== tema.slug)}
            titulo="Otras clases en Talavera"
          />
        </div>
      </main>
    </div>
  )
}
