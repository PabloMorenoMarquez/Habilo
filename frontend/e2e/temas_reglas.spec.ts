import { test, expect } from "@playwright/test"
import { TEMAS, profesoresDeTema, type AnuncioTema, type PerfilTema } from "../lib/temas"

// Reglas para asignar profesores a cada página (sin navegador).

function anuncio(id: string, cambios: Partial<AnuncioTema> = {}): AnuncioTema {
  return {
    id: `anuncio-${id}`,
    proveedor_id: id,
    titulo: "Clases particulares",
    descripcion: "",
    precio: "10.00",
    tipo_precio: "hora",
    categoria_nombre: "clases_particulares",
    online: false,
    ...cambios,
  }
}

function perfil(cambios: Partial<PerfilTema> = {}): PerfilTema {
  return {
    perfil_publico: true,
    ciudad: "Talavera de la Reina",
    materias: [],
    niveles: [],
    ...cambios,
  }
}

function temasDe(a: AnuncioTema, p: PerfilTema): string[] {
  const perfiles = new Map([[a.proveedor_id, p]])
  return TEMAS.filter((t) => profesoresDeTema(t.slug, [a], perfiles).total > 0).map((t) => t.slug)
}

test("reconoce materias y niveles escritos a mano", () => {
  expect(temasDe(anuncio("a"), perfil({ materias: ["Inglés"], niveles: ["E.S.O"] }))).toEqual([
    "primaria-eso",
    "ingles",
  ])
  expect(
    temasDe(anuncio("a"), perfil({ materias: ["matemáticas"], niveles: ["secundaria"] }))
  ).toEqual(["primaria-eso", "matematicas"])
})

test("el perfil manda sobre el texto del anuncio", () => {
  const estudiante = anuncio("a", {
    descripcion: "Estoy en primero de bachillerato y doy clases de primaria y ESO.",
  })
  expect(
    temasDe(estudiante, perfil({ materias: ["Lengua"], niveles: ["Primaria", "ESO"] }))
  ).toEqual(["primaria-eso"])
})

test("sin datos en el perfil se lee el anuncio", () => {
  const completo = anuncio("a", {
    descripcion: "Clases a alumnos de Primaria, ESO y Bachillerato, de todas las asignaturas.",
  })
  expect(temasDe(completo, perfil())).toEqual([
    "primaria-eso",
    "bachillerato",
    "ingles",
    "matematicas",
  ])
})

test("«todos los niveles» solo cuenta con una materia escolar", () => {
  expect(
    temasDe(anuncio("a"), perfil({ materias: ["Guitarra"], niveles: ["Todos los niveles"] }))
  ).toEqual([])
  expect(
    temasDe(anuncio("a"), perfil({ materias: ["Inglés"], niveles: ["Todos los niveles"] }))
  ).toEqual(["primaria-eso", "bachillerato", "ingles"])
})

test("un perfil privado o desconocido no sale", () => {
  const ingles = { materias: ["Inglés"], niveles: ["ESO"] }
  expect(temasDe(anuncio("a"), perfil({ ...ingles, perfil_publico: false }))).toEqual([])
  expect(profesoresDeTema("ingles", [anuncio("a")], new Map()).total).toBe(0)
})

test("un oficio no sale aunque el texto mencione una materia", () => {
  const pintor = anuncio("a", { categoria_nombre: "pintura", descripcion: "Pinto y hablo inglés" })
  expect(temasDe(pintor, perfil())).toEqual([])
})

test("un profesor con dos anuncios sale una vez, con el que nombra el tema", () => {
  const guitarra = anuncio("a", { id: "guitarra", titulo: "Clases de guitarra" })
  const ingles = anuncio("a", { id: "ingles", titulo: "Clases de inglés" })
  const perfiles = new Map([["a", perfil({ materias: ["Guitarra", "Inglés"], niveles: ["ESO"] })]])
  const { cercanos, total } = profesoresDeTema("ingles", [guitarra, ingles], perfiles)

  expect(total).toBe(1)
  expect(cercanos[0].id).toBe("ingles")
})

test("separa a los de fuera de Talavera y solo los admite online", () => {
  const datos = { materias: ["Inglés"], niveles: ["ESO"] }
  const perfiles = new Map([
    ["local", perfil(datos)],
    ["sin-ciudad", perfil({ ...datos, ciudad: null })],
    ["fuera-online", perfil({ ...datos, ciudad: "Jaraíz de la Vera" })],
    ["fuera", perfil({ ...datos, ciudad: "La Adrada" })],
    ["otra-talavera", perfil({ ...datos, ciudad: "Talavera la Real" })],
  ])
  const anuncios = [
    anuncio("local"),
    anuncio("sin-ciudad"),
    anuncio("fuera-online", { online: true }),
    anuncio("fuera"),
    anuncio("otra-talavera"),
  ]
  const r = profesoresDeTema("ingles", anuncios, perfiles)

  expect(r.cercanos.map((a) => a.proveedor_id)).toEqual(["local", "sin-ciudad"])
  expect(r.online.map((a) => a.proveedor_id)).toEqual(["fuera-online"])
  expect(r.total).toBe(3)
  expect(r.haySinCiudad).toBe(true)
})

test("el precio «desde» solo mira los anuncios por hora", () => {
  const datos = { materias: ["Inglés"], niveles: ["ESO"] }
  const perfiles = new Map([
    ["a", perfil(datos)],
    ["b", perfil(datos)],
    ["c", perfil(datos)],
  ])
  const anuncios = [
    anuncio("a", { precio: "12.50" }),
    anuncio("b", { precio: "17.00" }),
    anuncio("c", { precio: "5.00", tipo_precio: "sesión" }),
  ]
  expect(profesoresDeTema("ingles", anuncios, perfiles).precioDesde).toBe(12.5)
  expect(profesoresDeTema("ingles", anuncios.slice(2), perfiles).precioDesde).toBeNull()
})

test("cada tema tiene texto propio de extensión parecida", () => {
  for (const tema of TEMAS) {
    const palabras = tema.apartados.flatMap((a) => a.parrafos).join(" ").split(/\s+/).length
    expect(palabras, tema.slug).toBeGreaterThanOrEqual(130)
    expect(palabras, tema.slug).toBeLessThanOrEqual(250)
    expect(tema.descripcion.length, tema.slug).toBeLessThanOrEqual(155)
  }
})
