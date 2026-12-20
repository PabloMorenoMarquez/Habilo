import Link from "next/link"
import { RUTA_TEMAS, type Tema } from "@/lib/temas"

/** Enlaces a las páginas de clases por nivel y materia. Sin temas no pinta nada. */
export function EnlacesTemas({
  temas,
  titulo = "Clases por nivel y materia",
}: {
  temas: Tema[]
  titulo?: string
}) {
  if (temas.length === 0) return null

  return (
    <nav aria-labelledby="enlaces-temas">
      <h2 id="enlaces-temas" className="text-xl font-bold text-foreground">
        {titulo}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {temas.map((tema) => (
          <li key={tema.slug}>
            <Link
              href={`${RUTA_TEMAS}/${tema.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {tema.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
