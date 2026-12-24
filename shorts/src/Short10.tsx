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

// Short 10 (familias, post del blog): «Repasar en Navidad sin agobios». 29 s.
// Guion: docs/growth/content/2026-12-05-shorts-10-12.md (sección Short 10).
// Fechas: descanso escolar del 23/12/2026 al 08/01/2027 en Castilla-La Mancha (Orden 79/2026).
// s10-blog-plan.png: tabla del post (scripts/capturas-10-12.mjs); no lleva nombres de profesores.

const FPS = 30;
// Inicio de cada escena en segundos (el sonido se sincroniza con estos valores).
const T = { gancho: 0, e1: 2, e2: 8, e3: 14, cierre: 21, fin: 29 };
export const DURACION_10 = T.fin * FPS; // 870 fotogramas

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
    Repasar en Navidad sin <Pop>agobios</Pop>
  </GanchoFijo>
));

const Escena1 = escena(() => (
  <>
    <Cabecera2 etiqueta="Paso 1" frase="Del 23 al 27 de diciembre, sin libros.">
      Primero,
      <br />
      descansar
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Nochebuena y Navidad" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="Nada de deberes" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="Descansado, rinde más" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena2 = escena(() => (
  <>
    <Cabecera2 etiqueta="Paso 2" frase="A la misma hora y una materia cada día.">
      7 días
      <br />
      de repaso
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Primaria: 20-30 min" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="ESO: de 45 min a 1 h" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="Bachillerato: 1,5-2 h" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena3 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Paso 3"
      coral
      frase="Del 23 de diciembre al 10 de enero."
    >
      El plan,
      <br />
      día a día
    </Cabecera2>
    <ZonaMovil>
      <Phone
        src="s10-blog-plan.png"
        desde={5040}
        hasta={5900}
        inicio={0.8}
        duracion={5}
      />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="El plan completo, día a día, en el blog."
    cta={<>habilo.es/blog</>}
  >
    Descansar
    <br />
    también cuenta.
  </Cierre2>
));

const seg = (s: number) => Math.round(s * FPS);

export const Short10 = () => {
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={seg(T.e1 - T.gancho)} style={fondo} />
        <Escena1 name="Paso 1" from={seg(T.e1)} durationInFrames={seg(T.e2 - T.e1)} style={fondo} />
        <Escena2 name="Paso 2" from={seg(T.e2)} durationInFrames={seg(T.e3 - T.e2)} style={fondo} />
        <Escena3 name="Paso 3" from={seg(T.e3)} durationInFrames={seg(T.cierre - T.e3)} style={fondo} />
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
