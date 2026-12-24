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

// Short 12 (familias, post del blog): «3 errores en Navidad». 29 s.
// Guion: docs/growth/content/2026-12-05-shorts-10-12.md (sección Short 12).
// Los tres errores salen del post «Plan de estudio para las vacaciones de Navidad».
// Sin nombres, fotos ni reseñas de profesores: s11-busqueda.png va difuminada.

const FPS = 30;
// Inicio de cada escena en segundos (el sonido se sincroniza con estos valores).
const T = { gancho: 0, e1: 2, e2: 8, e3: 14, cierre: 21, fin: 29 };
export const DURACION_12 = T.fin * FPS; // 870 fotogramas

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
    3 errores en <Pop>Navidad</Pop>
  </GanchoFijo>
));

const Escena1 = escena(() => (
  <>
    <Cabecera2 etiqueta="Error 1" frase="Llegan las prisas y no da tiempo.">
      Todo el
      <br />7 de enero
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Dejarlo para el final" tachado />
      </Rise>
      <Rise delay={1.8}>
        <Fila2 texto="Repartirlo en 7 días" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena2 = escena(() => (
  <>
    <Cabecera2 etiqueta="Error 2" frase="Si el plan no se puede cumplir, se abandona.">
      Planes
      <br />
      imposibles
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="5 materias en una mañana" tachado />
      </Rise>
      <Rise delay={1.8}>
        <Fila2 texto="Una materia cada día" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena3 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Error 3"
      coral
      frase="Si hace falta profe, mejor hablarlo en diciembre."
    >
      Buscar profe
      <br />
      tarde
    </Cabecera2>
    <ZonaMovil>
      <Phone
        src="s11-busqueda.png"
        desde={1060}
        hasta={2060}
        inicio={0.8}
        duracion={5}
      />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="El plan de Navidad, día a día, en el blog."
    cta={<>habilo.es/blog</>}
  >
    Organízalo
    <br />
    en diciembre.
  </Cierre2>
));

const seg = (s: number) => Math.round(s * FPS);

export const Short12 = () => {
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={seg(T.e1 - T.gancho)} style={fondo} />
        <Escena1 name="Error 1" from={seg(T.e1)} durationInFrames={seg(T.e2 - T.e1)} style={fondo} />
        <Escena2 name="Error 2" from={seg(T.e2)} durationInFrames={seg(T.e3 - T.e2)} style={fondo} />
        <Escena3 name="Error 3" from={seg(T.e3)} durationInFrames={seg(T.cierre - T.e3)} style={fondo} />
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
