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

// Short 08 (familias, post del blog): «¿Ha suspendido? Haz esto primero». 29 s.
// Guion: docs/growth/content/2026-11-27-shorts-07-09.md (sección Short 08).
// Sin nombres, fotos ni reseñas de profesores: la captura s08-busqueda.png sale de
// scripts/capturas-08.mjs con fotos y filas de autor difuminadas.

const FPS = 30;
// Inicio de cada escena en segundos (el sonido se sincroniza con estos valores).
const T = { gancho: 0, paso1: 2, paso2: 8, paso3: 14, cierre: 21, fin: 29 };
export const DURACION_08 = T.fin * FPS; // 870 fotogramas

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
    ¿Ha suspendido? Haz esto <Pop>primero</Pop>
  </GanchoFijo>
));

const Tutor = escena(() => (
  <>
    <Cabecera2 etiqueta="Paso 1" frase="Antes de nada, entiende qué ha fallado.">
      Habla con tu hijo
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="¿Le falta base?" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="¿Le faltan hábitos?" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="¿Se bloquea en el examen?" fuerte />
      </Rise>
    </Lista>
  </>
));

const Materia = escena(() => (
  <>
    <Cabecera2 etiqueta="Paso 2" frase="Pide tutoría y elige por dónde empezar.">
      Una materia
      <br />
      cada vez
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Todo a la vez" tachado />
      </Rise>
      <Rise delay={1.8}>
        <Fila2 texto="Primero, la que bloquea al resto" fuerte />
      </Rise>
    </Lista>
  </>
));

const Profe = escena(() => (
  <>
    <Cabecera2
      etiqueta="Paso 3"
      coral
      frase="En Habilo ves materia y precio antes de escribir."
    >
      Busca profe
      <br />
      de su nivel
    </Cabecera2>
    <ZonaMovil>
      <Phone
        src="s08-busqueda.png"
        desde={1000}
        hasta={2200}
        inicio={0.8}
        duracion={5}
      />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="Hay tiempo para remontar. La guía completa, en el blog."
    cta={
      <>
        habilo.es/blog
      </>
    }
  >
    Diciembre
    <br />
    no es junio.
  </Cierre2>
));

const seg = (s: number) => Math.round(s * FPS);

export const Short08 = () => {
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={seg(T.paso1 - T.gancho)} style={fondo} />
        <Tutor name="Paso 1" from={seg(T.paso1)} durationInFrames={seg(T.paso2 - T.paso1)} style={fondo} />
        <Materia name="Paso 2" from={seg(T.paso2)} durationInFrames={seg(T.paso3 - T.paso2)} style={fondo} />
        <Profe name="Paso 3" from={seg(T.paso3)} durationInFrames={seg(T.cierre - T.paso3)} style={fondo} />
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
