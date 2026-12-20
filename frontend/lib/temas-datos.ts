import { cache } from "react"
import type { Categoria, Paginado, PerfilPublicoCompleto, ServicioBackend } from "@/lib/api"
import { fetchPublic, fetchPublicResponse } from "@/lib/server-api"
import {
  MINIMO_PROFESORES,
  TEMAS,
  profesoresDeTema,
  type PerfilTema,
  type Tema,
} from "@/lib/temas"

const POR_PAGINA = 100

const cargarAnuncios = cache(async (): Promise<ServicioBackend[]> => {
  const anuncios: ServicioBackend[] = []
  let hayMas = true

  while (hayMas) {
    const { status, data } = await fetchPublicResponse<Paginado<ServicioBackend>>(
      `/servicio/?limit=${POR_PAGINA}&offset=${anuncios.length}`
    )
    if (!data) throw new Error(`Temas: la API de anuncios respondió ${status}`)
    anuncios.push(...data.items)
    hayMas = data.has_more && data.items.length > 0
  }

  return anuncios
})

/** Categorías con algún anuncio publicado. Si la API falla, ninguna. */
export async function categoriasConAnuncios(): Promise<Categoria[]> {
  try {
    const [categorias, anuncios] = await Promise.all([
      fetchPublic<Categoria[]>("/categorias/"),
      cargarAnuncios(),
    ])
    const usadas = new Set(anuncios.map((anuncio) => anuncio.categoria_id))
    return (categorias ?? []).filter((categoria) => usadas.has(categoria.id))
  } catch {
    return []
  }
}

/**
 * Anuncios y perfiles públicos para las páginas por tema. Lanza un error si la
 * API falla: una página vacía con un 200 acabaría guardada en Google.
 */
export const cargarDatosTemas = cache(async () => {
  const anuncios = await cargarAnuncios()
  const ids = [
    ...new Set(anuncios.filter((a) => a.proveedor_perfil_publico).map((a) => a.proveedor_id)),
  ]

  const perfiles = new Map<string, PerfilTema>()
  await Promise.all(
    ids.map(async (id) => {
      const { status, data } = await fetchPublicResponse<PerfilPublicoCompleto>(`/proveedor/${id}`)
      if (data) perfiles.set(id, data)
      // 404: el perfil se borró entre las dos peticiones.
      else if (status !== 404) throw new Error(`Temas: la API de perfiles respondió ${status}`)
    })
  )

  return { anuncios, perfiles }
})

/** Temas con profesores suficientes. Si la API falla, ninguno: los enlaces pueden faltar un rato. */
export async function temasActivos(): Promise<Tema[]> {
  try {
    const { anuncios, perfiles } = await cargarDatosTemas()
    return TEMAS.filter(
      (tema) => profesoresDeTema(tema.slug, anuncios, perfiles).total >= MINIMO_PROFESORES
    )
  } catch {
    return []
  }
}
