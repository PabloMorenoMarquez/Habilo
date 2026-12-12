import Link from "next/link"
import { MessageSquareQuote, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { ResenaPublica } from "@/lib/api"
import { detallesResenaAlumno } from "@/lib/resenas"

function formatearFecha(fecha: string | null): string | null {
  if (!fecha) return null
  const dia = new Date(fecha)
  if (Number.isNaN(dia.getTime())) return null
  return dia.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })
}

interface MisResenasCardProps {
  resenas: ResenaPublica[]
  /** Id de la ficha si es pública; null si las familias no la ven. */
  perfilPublicoId: string | null
}

/** Opiniones publicadas del profesor, en su panel. */
export default function MisResenasCard({ resenas, perfilPublicoId }: MisResenasCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <section aria-labelledby="mis-resenas-titulo" className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageSquareQuote size={16} className="text-muted-foreground" aria-hidden="true" />
              <h2 id="mis-resenas-titulo" className="text-sm font-medium text-foreground">
                Tus opiniones{resenas.length > 0 && ` (${resenas.length})`}
              </h2>
            </div>
            {perfilPublicoId && (
              <Link
                href={`/profesores/${perfilPublicoId}`}
                className="text-xs font-medium text-primary underline-offset-2 hover:underline"
              >
                Ver mi perfil público
              </Link>
            )}
          </div>

          {resenas.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Todavía no tienes opiniones publicadas. Pídeselas a tus alumnos con el enlace de aquí abajo.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {resenas.map((resena, index) => {
                const detalles = [
                  ...(resena.origen === "alumno" ? detallesResenaAlumno(resena) : []),
                  formatearFecha(resena.fecha),
                ].filter(Boolean)
                return (
                  <li key={`${resena.autor_nombre}-${resena.fecha ?? index}`} className="space-y-1 py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-foreground">{resena.autor_nombre}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-sm">
                        <Star size={14} className="fill-amber-400 text-amber-400" aria-hidden="true" />
                        <span className="sr-only">Nota: </span>
                        <span className="font-semibold">{resena.puntuacion}</span>
                      </span>
                    </div>
                    {resena.comentario && (
                      <p className="whitespace-pre-line break-words text-sm text-foreground">{resena.comentario}</p>
                    )}
                    {detalles.length > 0 && (
                      <p className="text-xs text-muted-foreground">{detalles.join(" · ")}</p>
                    )}
                  </li>
                )
              })}
            </ul>
          )}

          {!perfilPublicoId && resenas.length > 0 && (
            <p className="text-xs text-muted-foreground">
              Tu perfil es privado: las familias no ven estas opiniones hasta que lo hagas público.
            </p>
          )}
        </section>
      </CardContent>
    </Card>
  )
}
