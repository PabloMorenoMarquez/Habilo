import type React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { titulo } from "./comun";
import { MARCA } from "./marca";
import { COLORS, SAFE } from "./ui";

// Piezas compartidas desde la tanda 13-15. Los shorts 07-12 llevan su propia copia.

/** Palabra resaltada del gancho: «pop» de escala 1 → 1,06 → 1 entre 0,15 y 0,45 s. */
export const Pop = ({ children }: { readonly children: React.ReactNode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <span
      style={{
        display: "inline-block",
        color: MARCA.azul,
        scale: interpolate(
          frame,
          [0.15 * fps, 0.3 * fps, 0.45 * fps],
          [1, 1.06, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.quad),
          },
        ),
        transformOrigin: "0% 60%",
      }}
    >
      {children}
    </span>
  );
};

/** Gancho visible desde el fotograma 0, sin fundido. */
export const GanchoFijo = ({
  children,
  tamano = 150,
}: {
  readonly children: React.ReactNode;
  readonly tamano?: number;
}) => (
  <AbsoluteFill
    style={{ justifyContent: "center", padding: `0 ${SAFE.side}px` }}
  >
    <Interactive.H1
      name="Gancho"
      style={{ ...titulo, fontSize: tamano, letterSpacing: -4, color: COLORS.tinta }}
    >
      {children}
    </Interactive.H1>
  </AbsoluteFill>
);

/** Lista de filas bajo la cabecera. */
export const Lista = ({ children }: { readonly children: React.ReactNode }) => (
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
