// Utilidades de las reseñas de profesores (formulario /opina y ficha pública).

/**
 * Caracteres de un texto recortado, contados como el backend (pydantic cuenta
 * puntos de código Unicode). `.length` cuenta unidades UTF-16 y un emoji vale 2,
 * así que un comentario corto con emojis pasaría aquí y el servidor lo rechazaría.
 */
export function contarCaracteres(texto: string): number {
  return Array.from(texto.trim()).length
}

/**
 * Frase bajo «Reseñas» en la ficha. Habilo solo revisa antes de publicar las
 * reseñas de alumnos por enlace; las valoraciones de clases reservadas en
 * Habilo se publican al momento, así que si hay alguna la frase no puede decir
 * que se revisan todas.
 */
export function fraseRevisionResenas(resenas: { origen?: "habilo" | "alumno" }[]): string {
  const hayDeClaseReservada = resenas.some((resena) => resena.origen !== "alumno")
  if (!hayDeClaseReservada) {
    return "Las reseñas las escriben alumnos y familias del profesor. Habilo revisa cada una antes de publicarla y comprueba algunas con quien la escribió."
  }
  return "Las reseñas las escriben alumnos y familias del profesor, o quien ha hecho una clase reservada en Habilo. Habilo revisa antes de publicarlas las de alumnos y familias, y comprueba algunas con quien la escribió."
}

// Reseñas de alumnos por enlace: quién la escribe y desde cuándo da clase con el profesor.
const RELACION_LABELS: Record<string, string> = {
  alumno: "alumno/a",
  padre_madre: "madre/padre de alumno",
}

const ANTIGUEDAD_LABELS: Record<string, string> = {
  menos_3_meses: "menos de 3 meses",
  "3_12_meses": "de 3 a 12 meses",
  mas_1_ano: "más de 1 año",
}

export function detallesResenaAlumno(resena: { relacion?: string | null; antiguedad?: string | null }): string[] {
  return [
    resena.relacion ? RELACION_LABELS[resena.relacion] : undefined,
    resena.antiguedad ? ANTIGUEDAD_LABELS[resena.antiguedad] : undefined,
  ].filter((detalle): detalle is string => Boolean(detalle))
}

/** Media de las notas, o null si no hay ninguna (no se enseña un «0»). */
export function mediaResenas(resenas: { puntuacion: number }[]): number | null {
  if (resenas.length === 0) return null
  return resenas.reduce((suma, resena) => suma + resena.puntuacion, 0) / resenas.length
}
