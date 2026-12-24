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

// Short 09 (profesores): pon tú el precio de tus clases. 29 s (870 fotogramas a 30 fps).
// Guion: docs/growth/content/2026-11-27-shorts-07-09.md (sección 09).
// Cifras verificables a 27/11/2026, siempre «en Habilo» (no «en Talavera»):
// 6 anuncios activos, de 8 a 17 €/h, uno de guitarra. Volver a comprobarlas antes de renderizar.
// Captura: public/s09-busqueda.png (scripts/capturas-09.mjs, nombres y fotos difuminados).
// Promesas de habilo.es/da-clases: gratis y sin comisión DURANTE LA FASE PILOTO.

const FPS = 30;
export const DURACION_09 = 29 * FPS;

/** Palabra resaltada con un «pop» de escala 1 → 1,06 → 1 entre 0,15 y 0,45 s. */
const Resaltada = ({ children }: { readonly children: React.ReactNode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const escala = interpolate(
    frame,
    [0.15 * fps, 0.3 * fps, 0.45 * fps],
    [1, 1.06, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.45, 0, 0.25, 1),
    },
  );
  return (
    <span
      style={{
        color: MARCA.azul,
        display: "inline-block",
        scale: String(escala),
        transformOrigin: "50% 60%",
      }}
    >
      {children}
    </span>
  );
};

/** Gancho visible desde el fotograma 0: sin Rise ni fundido de entrada. */
const GanchoFijo = ({ children }: { readonly children: React.ReactNode }) => (
  <AbsoluteFill
    style={{ justifyContent: "center", padding: `0 ${SAFE.side}px` }}
  >
    <Interactive.H1
      name="Gancho"
      style={{
        ...titulo,
        fontSize: 150,
        fontWeight: 800,
        letterSpacing: -4,
        color: COLORS.tinta,
      }}
    >
      {children}
    </Interactive.H1>
  </AbsoluteFill>
);

const Lista = ({ children }: { readonly children: React.ReactNode }) => (
  <div
    style={{
      position: "absolute",
      top: 700,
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
    Pon tú el <Resaltada>precio</Resaltada> de tus clases
  </GanchoFijo>
));

const Precios = escena(() => (
  <>
    <Cabecera2 etiqueta="Hoy en Habilo" frase="Cada profe decide el suyo.">
      De 8 a 17 € la hora
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="6 anuncios publicados" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="Repaso escolar y también guitarra" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="Y lo cambias cuando quieras" fuerte />
      </Rise>
    </Lista>
  </>
));

const AlaVista = escena(() => (
  <>
    <Cabecera2
      etiqueta="A la vista"
      frase="Las familias te escriben sabiendo cuánto cobras."
    >
      Tu precio se ve antes
    </Cabecera2>
    <ZonaMovil>
      <Phone
        src="s09-busqueda.png"
        desde={1000}
        hasta={2200}
        inicio={0.6}
        duracion={5}
      />
    </ZonaMovil>
  </>
));

const Comision = escena(() => (
  <>
    <Cabecera2
      etiqueta="Fase piloto"
      coral
      frase="Gratis y sin comisión durante la fase piloto."
    >
      Sin comisión
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Comisión por clase: 0 €" />
      </Rise>
      <Rise delay={1.8}>
        <Fila2 texto="Lo que cobras: para ti" fuerte />
      </Rise>
    </Lista>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="Publica tus clases en Talavera en dos minutos."
    cta={
      <>
        Busca habilo.es
        <br />y pulsa «Soy profesor»
      </>
    }
    nota="Gratis y sin comisión durante la fase piloto."
  >
    Tu precio.
    <br />
    Tus alumnos.
  </Cierre2>
));

export const Short09 = () => {
  const { fps } = useVideoConfig();
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={2 * fps} style={fondo} />
        <Precios name="Precios" from={2 * fps} durationInFrames={6 * fps} style={fondo} />
        <AlaVista name="A la vista" from={8 * fps} durationInFrames={6 * fps} style={fondo} />
        <Comision name="Sin comisión" from={14 * fps} durationInFrames={7 * fps} style={fondo} />
        <Final
          name="Cierre"
          from={21 * fps}
          durationInFrames={8 * fps}
          style={{ backgroundColor: MARCA.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
