import type React from "react";
import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const COLORS = {
  crema: "#FAF5EA",
  tinta: "#0F1B2D",
  tintaSuave: "#4A5568",
  azul: "#0057E0",
  blanco: "#FFFFFF",
  linea: "#E4DCCB",
};

// Zona segura de TikTok/Reels/Shorts: sin texto en los 220 px de arriba ni en los 320 px de abajo.
export const SAFE = { top: 220, bottom: 320, side: 80 };

const SALIDA = Easing.bezier(0.16, 1, 0.3, 1);

/** Aparece subiendo 40 px. `delay` en segundos desde el inicio de la escena. */
export const Rise = ({
  delay = 0,
  children,
  style,
}: {
  readonly delay?: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inicio = delay * fps;
  return (
    <div
      style={{
        ...style,
        opacity: interpolate(frame, [inicio, inicio + 0.35 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(
          frame,
          [inicio, inicio + 0.6 * fps],
          ["0px 40px", "0px 0px"],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SALIDA },
        ),
      }}
    >
      {children}
    </div>
  );
};

/** Etiqueta tipo píldora: "Error 1". */
export const Pill = ({ children }: { readonly children: React.ReactNode }) => (
  <div
    style={{
      display: "inline-block",
      backgroundColor: COLORS.azul,
      color: COLORS.blanco,
      fontSize: 44,
      fontWeight: 700,
      padding: "14px 34px",
      borderRadius: 999,
      letterSpacing: 0.5,
    }}
  >
    {children}
  </div>
);

/**
 * Móvil con una captura larga que se desplaza hacia arriba.
 * `hasta` es el desplazamiento final en px de la captura ya escalada.
 */
export const Phone = ({
  src,
  hasta,
  desde = 0,
  inicio = 0.6,
  duracion = 5,
  alto = 1400,
}: {
  readonly src: string;
  readonly hasta: number;
  readonly desde?: number;
  readonly inicio?: number;
  readonly duracion?: number;
  readonly alto?: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        width: 700,
        height: alto,
        borderRadius: 72,
        backgroundColor: COLORS.tinta,
        padding: 20,
        boxShadow: "0 40px 90px rgba(15, 27, 45, 0.28)",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: 660,
          height: alto - 40,
          borderRadius: 54,
          overflow: "hidden",
          // Mismo fondo que la web, para que no se note si la captura se acaba.
          backgroundColor: "#F3F6FB",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: 660,
            display: "block",
            translate: interpolate(
              frame,
              [inicio * fps, (inicio + duracion) * fps],
              [`0px ${-desde}px`, `0px ${-hasta}px`],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.45, 0, 0.25, 1),
              },
            ),
          }}
        />
      </div>
    </div>
  );
};
