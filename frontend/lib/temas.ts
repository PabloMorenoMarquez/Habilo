// Páginas de clases por nivel y materia en Talavera (/clases-particulares-talavera/[tema]).
// Aquí solo hay datos y funciones puras; las peticiones a la API están en temas-datos.ts.

export type TemaSlug = "primaria-eso" | "bachillerato" | "ingles" | "matematicas"

export type Tema = {
  slug: TemaSlug
  /** Cómo se nombra en un enlace: «Primaria y ESO». */
  nombre: string
  descripcion: string
  entradilla: string
  apartados: { titulo: string; parrafos: string[] }[]
}

export type AnuncioTema = {
  id: string
  proveedor_id: string
  titulo: string
  descripcion: string | null
  precio: string
  tipo_precio: string
  categoria_nombre: string | null
  online?: boolean
}

export type PerfilTema = {
  perfil_publico: boolean
  ciudad: string | null
  materias: string[]
  niveles: string[]
}

export type ProfesoresDeTema<T> = {
  /** De Talavera o sin ciudad indicada. */
  cercanos: T[]
  /** De otra ciudad, con clases online. */
  online: T[]
  total: number
  /** Precio por hora más bajo, o null si ninguno cobra por horas. */
  precioDesde: number | null
  /** Hay algún profesor sin ciudad en su perfil. */
  haySinCiudad: boolean
}

/** Con menos profesores la página no se indexa ni se enlaza. */
export const MINIMO_PROFESORES = 2

export const RUTA_TEMAS = "/clases-particulares-talavera"

export const TEMAS: Tema[] = [
  {
    slug: "primaria-eso",
    nombre: "Primaria y ESO",
    descripcion:
      "Profesores particulares de Primaria y ESO en Talavera de la Reina, con el precio a la vista. Compara y escribe directamente al profesor.",
    entradilla:
      "Apoyo con los deberes, repaso de una asignatura suelta o ayuda para recuperar una evaluación.",
    apartados: [
      {
        titulo: "Qué conviene tener claro antes de escribir",
        parrafos: [
          "En Primaria, muchas familias buscan a alguien que acompañe con los deberes y ayude a coger rutina. En la ESO suele tratarse de una o dos asignaturas concretas. Son trabajos distintos, y no todos los profesores hacen los dos.",
          "Cuando escribas, di el curso, las asignaturas, qué días os vienen bien y si preferís clase en casa, en casa del profesor u online. Con eso el profesor puede decirte desde el primer mensaje si encaja.",
        ],
      },
      {
        titulo: "Cómo saber si está funcionando",
        parrafos: [
          "Acordad un objetivo sencillo para las primeras semanas: llevar los deberes al día, entender un tema o preparar un examen con fecha. Es más fácil de valorar que «mejorar las notas».",
          "Si ha suspendido varias asignaturas a la vez, habla antes con el tutor del colegio o del instituto. Puede que el problema sea de organización y no de una materia, y eso cambia el tipo de ayuda que necesita.",
        ],
      },
    ],
  },
  {
    slug: "bachillerato",
    nombre: "Bachillerato",
    descripcion:
      "Profesores particulares de Bachillerato en Talavera de la Reina y online. Mira qué asignaturas da cada uno, compara precios y escríbele.",
    entradilla: "Para una asignatura que se atasca, un examen cercano o la preparación de la PAU.",
    apartados: [
      {
        titulo: "Busca por asignatura, no solo por curso",
        parrafos: [
          "En Bachillerato el temario se especializa, y quien da bien Historia no tiene por qué dar Física. Abre el anuncio, mira qué asignaturas menciona el profesor y pregúntale si ha dado ese curso y esa modalidad.",
          "Ayuda mucho enviarle el último examen corregido o la lista de temas que entran. Así puede decirte si lo ve asumible y cuántas horas a la semana harían falta.",
        ],
      },
      {
        titulo: "Si el objetivo es la PAU",
        parrafos: [
          "Pregunta si trabaja con exámenes de años anteriores de Castilla-La Mancha y cómo corrige. Practicar con tiempo limitado y revisar los fallos es tan importante como repasar la teoría.",
          "No hace falta esperar a la primavera. Empezar con una hora semanal de la asignatura más floja deja margen para cambiar de plan si algo no funciona. Y si los horarios del instituto complican quedar, en esta página también puede haber profesores que dan clase online.",
        ],
      },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    descripcion:
      "Profesores particulares de inglés en Talavera de la Reina y online: apoyo escolar, conversación o exámenes. Compara precios y escríbeles.",
    entradilla: "Apoyo para el colegio o el instituto, conversación o preparación de un examen oficial.",
    apartados: [
      {
        titulo: "Tres objetivos, tres tipos de clase",
        parrafos: [
          "Aprobar la asignatura, soltarse hablando y sacar un título oficial no se preparan igual. Para la asignatura, el profesor necesita el libro y las fechas de los exámenes. Para hablar, lo importante es que la clase sea sobre todo en inglés. Para un título, que conozca el formato de esa prueba.",
          "Dilo en el primer mensaje, junto con el nivel aproximado. Si no lo sabes, vale con el curso o con lo último que aprobaste.",
        ],
      },
      {
        titulo: "Qué preguntar al profesor",
        parrafos: [
          "Si es para un examen oficial, pregunta qué pruebas ha preparado y si hace simulacros completos. Si es para un niño, cómo organiza la clase y cuánto rato se habla. En los dos casos, pregunta cómo te contará los avances.",
          "Un profesor que da todas las asignaturas puede encajar bien para apoyo escolar. Para un título, busca a alguien que lo mencione en su anuncio.",
        ],
      },
    ],
  },
  {
    slug: "matematicas",
    nombre: "Matemáticas",
    descripcion:
      "Profesores particulares de matemáticas en Talavera de la Reina, con el precio a la vista. Compara anuncios y escribe directamente al profesor.",
    entradilla: "Para entender lo que se ha quedado atrás y llegar al examen con práctica suficiente.",
    apartados: [
      {
        titulo: "Encuentra primero dónde está el fallo",
        parrafos: [
          "En matemáticas casi todo se apoya en lo anterior. A veces el problema con las ecuaciones viene de las fracciones o de los signos, y repetir ejercicios del tema actual no lo arregla. Un buen comienzo es que el profesor vea un examen corregido y localice desde dónde hay que repasar.",
          "Para la primera clase, ten a mano el libro, el cuaderno y la fecha del próximo examen. Si faltan pocos días, dilo: se prioriza de otra manera.",
        ],
      },
      {
        titulo: "Qué preguntar antes de empezar",
        parrafos: [
          "Di el curso exacto, porque Primaria, ESO y Bachillerato piden preparaciones distintas y no todos los profesores llegan a los cursos altos. Pregunta también si deja ejercicios entre clases y si los corrige.",
          "Una hora a la semana sirve de poco sin practicar por cuenta propia. Acordad cuánto trabajo hay que hacer entre una clase y la siguiente, y revisad a las pocas semanas si ya resuelve solo ejercicios que antes no le salían.",
        ],
      },
    ],
  },
]

export function buscarTema(slug: string): Tema | null {
  return TEMAS.find((tema) => tema.slug === slug) ?? null
}

/** Sin tildes, mayúsculas ni puntos: «E.S.O.» y «eso» quedan iguales. */
function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\./g, "")
    .toLowerCase()
}

const TODAS_LAS_MATERIAS = /\btod[ao]s (las )?(materias|asignaturas)\b/
const TODOS_LOS_NIVELES = /\btodos los niveles\b/
// «Todos los niveles» en guitarra no significa Primaria: hace falta una materia escolar.
const MATERIA_ESCOLAR =
  /\b(ingles|frances|matematicas?|mates|lengua|literatura|fisica|quimica|biologia|historia|geografia|refuerzo|apoyo escolar|deberes|asignaturas|materias)\b/

const NIVELES = {
  primaria: /\bprimaria\b/,
  eso: /\b(eso|secundaria)\b/,
  bachillerato: /\bbachiller(ato)?\b/,
}

function encajaEnTema(slug: TemaSlug, anuncio: AnuncioTema, perfil: PerfilTema): boolean {
  // Manda lo que el profesor puso en su perfil. El texto del anuncio solo suple
  // un campo vacío: «estoy en primero de bachillerato» no es dar Bachillerato.
  const textoAnuncio = normalizar(`${anuncio.titulo} ${anuncio.descripcion ?? ""}`)
  const materias = perfil.materias.length > 0 ? normalizar(perfil.materias.join(", ")) : textoAnuncio
  const niveles = perfil.niveles.length > 0 ? normalizar(perfil.niveles.join(", ")) : textoAnuncio

  const todosLosNiveles = TODOS_LOS_NIVELES.test(niveles) && MATERIA_ESCOLAR.test(materias)
  const daPrimariaOEso =
    todosLosNiveles || NIVELES.primaria.test(niveles) || NIVELES.eso.test(niveles)
  const daBachillerato = todosLosNiveles || NIVELES.bachillerato.test(niveles)
  const daTodo = TODAS_LAS_MATERIAS.test(materias) && (daPrimariaOEso || daBachillerato)

  switch (slug) {
    case "primaria-eso":
      return daPrimariaOEso
    case "bachillerato":
      return daBachillerato
    case "ingles":
      return daTodo || /\bingles\b/.test(materias)
    case "matematicas":
      return daTodo || /\b(matematicas?|mates)\b/.test(materias)
  }
}

const MENCION: Record<TemaSlug, RegExp> = {
  "primaria-eso": /\b(primaria|eso|secundaria)\b/,
  bachillerato: NIVELES.bachillerato,
  ingles: /\bingles\b/,
  matematicas: /\b(matematicas?|mates)\b/,
}

function esDeTalavera(ciudad: string): boolean {
  return /\btalavera de la reina\b/.test(ciudad) || ciudad.trim() === "talavera"
}

/** Profesores de un tema: uno por persona, solo con perfil público. */
export function profesoresDeTema<T extends AnuncioTema>(
  slug: TemaSlug,
  anuncios: T[],
  perfiles: ReadonlyMap<string, PerfilTema>
): ProfesoresDeTema<T> {
  const elegidos = new Map<string, T>()

  for (const anuncio of anuncios) {
    const perfil = perfiles.get(anuncio.proveedor_id)
    if (!perfil?.perfil_publico) continue
    if (!normalizar(anuncio.categoria_nombre ?? "").startsWith("clases")) continue
    if (!encajaEnTema(slug, anuncio, perfil)) continue

    // Con varios anuncios se queda el primero que nombre el tema.
    const menciona = (a: T) => MENCION[slug].test(normalizar(`${a.titulo} ${a.descripcion ?? ""}`))
    const previo = elegidos.get(anuncio.proveedor_id)
    if (!previo || (!menciona(previo) && menciona(anuncio))) {
      elegidos.set(anuncio.proveedor_id, anuncio)
    }
  }

  const cercanos: T[] = []
  const online: T[] = []
  let haySinCiudad = false

  for (const [proveedorId, anuncio] of elegidos) {
    const ciudad = normalizar(perfiles.get(proveedorId)?.ciudad ?? "").trim()
    if (!ciudad) {
      haySinCiudad = true
      cercanos.push(anuncio)
    } else if (esDeTalavera(ciudad)) {
      cercanos.push(anuncio)
    } else if (anuncio.online) {
      online.push(anuncio)
    }
  }

  const precios = [...cercanos, ...online]
    .filter((anuncio) => anuncio.tipo_precio === "hora")
    .map((anuncio) => Number(anuncio.precio))
    .filter((precio) => Number.isFinite(precio) && precio > 0)

  return {
    cercanos,
    online,
    total: cercanos.length + online.length,
    precioDesde: precios.length > 0 ? Math.min(...precios) : null,
    haySinCiudad,
  }
}
