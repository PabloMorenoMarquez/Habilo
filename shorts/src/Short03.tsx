import type React from "react";
import { AbsoluteFill, Track, useVideoConfig } from "remotion";
import { Cabecera, Cierre, escena, Gancho, ZonaMovil } from "./comun";
import { COLORS, fontFamily, Phone, Rise, SAFE } from "./ui";

// Short 03: cómo saber si un profesor es bueno en 5 minutos. 38 s.

/** Burbuja de chat genérica. No imita ninguna app concreta ni muestra datos reales. */
const Burbuja = ({
  children,
  mia = false,
}: {
  readonly children: React.ReactNode;
  readonly mia?: boolean;
}) => (
  <div
    style={{
      alignSelf: mia ? "flex-end" : "flex-start",
      maxWidth: 760,
      padding: "34px 42px",
      borderRadius: 44,
      borderBottomRightRadius: mia ? 10 : 44,
      borderBottomLeftRadius: mia ? 44 : 10,
      backgroundColor: mia ? COLORS.azul : COLORS.blanco,
      color: mia ? COLORS.blanco : COLORS.tinta,
      border: mia ? "none" : `3px solid ${COLORS.linea}`,
      fontSize: 50,
      fontWeight: 700,
      lineHeight: 1.25,
    }}
  >
    {children}
  </div>
);

const Chat = ({ children }: { readonly children: React.ReactNode }) => (
  <div
    style={{
      position: "absolute",
      top: 800,
      left: SAFE.side,
      right: SAFE.side,
      display: "flex",
      flexDirection: "column",
      gap: 30,
    }}
  >
    {children}
  </div>
);

const Apertura = escena(() => (
  <Gancho>
    3 preguntas.
    <br />
    <span style={{ color: COLORS.azul }}>5 minutos.</span>
  </Gancho>
));

const Pregunta1 = escena(() => (
  <>
    <Cabecera etiqueta="Pregunta 1" frase="Si no concreta, improvisa.">
      ¿Qué harás las primeras 4 clases?
    </Cabecera>
    <Chat>
      <Rise delay={1} style={{ display: "flex", flexDirection: "column" }}>
        <Burbuja mia>¿Qué harás en las primeras 4 clases?</Burbuja>
      </Rise>
      <Rise delay={3} style={{ display: "flex", flexDirection: "column" }}>
        <Burbuja>Pues… ya lo vamos viendo.</Burbuja>
      </Rise>
      <Rise delay={5} style={{ display: "flex", flexDirection: "column" }}>
        <Burbuja>
          Repaso de base, un examen de prueba y plan por semanas.
        </Burbuja>
      </Rise>
    </Chat>
  </>
));

const Nivel = ({
  texto,
  activo = false,
}: {
  readonly texto: string;
  readonly activo?: boolean;
}) => (
  <div
    style={{
      padding: "38px 44px",
      borderRadius: 32,
      backgroundColor: activo ? COLORS.azul : COLORS.blanco,
      color: activo ? COLORS.blanco : COLORS.tintaSuave,
      border: activo ? "none" : `3px solid ${COLORS.linea}`,
      fontSize: 52,
      fontWeight: activo ? 800 : 700,
    }}
  >
    {texto}
  </div>
);

const Pregunta2 = escena(() => (
  <>
    <Cabecera
      etiqueta="Pregunta 2"
      frase="Ocho años de experiencia no siempre incluyen tu curso."
    >
      ¿Has enseñado este nivel?
    </Cabecera>
    <div
      style={{
        position: "absolute",
        top: 860,
        left: SAFE.side,
        right: SAFE.side,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <Rise delay={0.8}>
        <Nivel texto="Primaria" />
      </Rise>
      <Rise delay={1.6}>
        <Nivel texto="ESO" />
      </Rise>
      <Rise delay={2.4}>
        <Nivel texto="2.º de Bachillerato  ←  el tuyo" activo />
      </Rise>
      <Rise delay={3.2}>
        <Nivel texto="Universidad" />
      </Rise>
    </div>
  </>
));

const Pregunta3 = escena(() => (
  <>
    <Cabecera
      etiqueta="Pregunta 3"
      frase="Desplazamiento, material, cancelaciones. Pídelo por escrito."
    >
      ¿Qué incluye el precio?
    </Cabecera>
    <ZonaMovil>
      <Phone src="servicio-largo.png" hasta={1230} inicio={1} duracion={5} />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre
    promesa="Tres respuestas claras, y haces una prueba."
    cta="Compara profesores en Habilo"
  >
    Pregunta antes de pagar.
  </Cierre>
));

export const Short03 = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura
          name="Gancho"
          durationInFrames={2.5 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Pregunta1
          name="Pregunta 1"
          from={2.5 * fps}
          durationInFrames={9.5 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Pregunta2
          name="Pregunta 2"
          from={12 * fps}
          durationInFrames={10 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Pregunta3
          name="Pregunta 3"
          from={22 * fps}
          durationInFrames={10 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Final
          name="Cierre"
          from={32 * fps}
          durationInFrames={6 * fps}
          style={{ backgroundColor: COLORS.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
