import type React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { escena, titulo, ZonaMovil } from "./comun";
import { Cabecera2, Cierre2, Fila2, MARCA } from "./marca";
import { COLORS, fontFamily, Phone, Rise, SAFE } from "./ui";

// Short 11 (profesores): «Las familias buscan profe ahora». 28 s.
// Guion: docs/growth/content/2026-12-05-shorts-10-12.md (sección Short 11).
// Promesas sacadas de habilo.es/da-clases: gratis y sin comisión DURANTE LA FASE PILOTO.
// Sin nombres, fotos ni reseñas de profesores: s11-busqueda.png (scripts/capturas-10-12.mjs) va difuminada.

const FPS = 30;
// Inicio de cada escena en segundos (el sonido se sincroniza con estos valores).
const T = { gancho: 0, e1: 2, e2: 8, e3: 14, cierre: 20, fin: 28 };
export const DURACION_11 = T.fin * FPS; // 840 fotogramas

/**
 * Gancho visible desde el fotograma 0: sin Rise ni fundido.
 * Solo la palabra resaltada hace un «pop» de escala 1 → 1,06 → 1 entre 0,15 y 0,45 s.
 */
const Pop = ({ children }: { readonly children: React.ReactNode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const escala = interpolate(
    frame,
    [0.15 * fps, 0.3 * fps, 0.45 * fps],
    [1, 1.06, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );
  return (
    <span
      style={{
        display: "inline-block",
        color: MARCA.azul,
        scale: String(escala),
        transformOrigin: "0% 60%",
      }}
    >
      {children}
    </span>
  );
};

const GanchoFijo = ({ children }: { readonly children: React.ReactNode }) => (
  <AbsoluteFill
    style={{ justifyContent: "center", padding: `0 ${SAFE.side}px` }}
  >
    <Interactive.H1
      name="Gancho"
      style={{ ...titulo, fontSize: 150, letterSpacing: -4, color: COLORS.tinta }}
    >
      {children}
    </Interactive.H1>
  </AbsoluteFill>
);

/** Lista de filas bajo la cabecera. */
const Lista = ({ children }: { readonly children: React.ReactNode }) => (
  <div
    style={{
      position: "absolute",
      top: 800,
      left: SAFE.side,
      right: SAFE.side,
      display: "flex",
      flexDirection: "column",
      gap: 24,
    }}
  >
    {children}
  </div>
);

const Apertura = escena(() => (
  <GanchoFijo>
    Las familias buscan profe <Pop>ahora</Pop>
  </GanchoFijo>
));

const Escena1 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Por qué ahora"
      frase="Las vacaciones son el momento de organizar el refuerzo."
    >
      Antes
      <br />
      de Reyes
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Notas de la 1.ª evaluación" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="Vacaciones: 23/12 al 8/1" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="¿Te encuentran a ti?" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena2 = escena(() => (
  <>
    <Cabecera2
      etiqueta="En Habilo"
      frase="Las familias buscan por materia y ven tu precio."
    >
      Que te
      <br />
      encuentren
    </Cabecera2>
    <ZonaMovil>
      <Phone
        src="s11-busqueda.png"
        desde={1060}
        hasta={2060}
        inicio={0.6}
        duracion={5}
      />
    </ZonaMovil>
  </>
));

const Escena3 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Tú decides"
      coral
      frase="Gratis y sin comisión durante la fase piloto."
    >
      Tus días,
      <br />
      tu precio
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Horario por días" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="Precio a la vista" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="Te escriben directamente" fuerte />
      </Rise>
    </Lista>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="Publica tus clases en Talavera."
    cta={
      <>
        Busca habilo.es
        <br />y pulsa «Soy profesor»
      </>
    }
    nota="Gratis y sin comisión durante la fase piloto."
  >
    Que te encuentren antes de Reyes.
  </Cierre2>
));

const seg = (s: number) => Math.round(s * FPS);

export const Short11 = () => {
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={seg(T.e1 - T.gancho)} style={fondo} />
        <Escena1 name="Por qué ahora" from={seg(T.e1)} durationInFrames={seg(T.e2 - T.e1)} style={fondo} />
        <Escena2 name="En Habilo" from={seg(T.e2)} durationInFrames={seg(T.e3 - T.e2)} style={fondo} />
        <Escena3 name="Tú decides" from={seg(T.e3)} durationInFrames={seg(T.cierre - T.e3)} style={fondo} />
        <Final
          name="Cierre"
          from={seg(T.cierre)}
          durationInFrames={seg(T.fin - T.cierre)}
          style={{ backgroundColor: MARCA.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
