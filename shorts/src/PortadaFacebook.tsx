import { AbsoluteFill } from "remotion";
import { COLORS, fontFamily } from "./ui";

// Portada de la página de Facebook, 1640x720. Medido en la página publicada el 2026-12-12:
// - El ordenador recorta unos 48 px arriba y abajo; el móvil, unos 55 px.
// - En la web móvil, la foto de perfil tapa el centro desde y = 313.
// Por eso el titular acaba antes de esa altura. La dirección queda debajo: se ve en el
// ordenador y en el móvil desaparece entera detrás de la foto, sin cortarse.
export const PortadaFacebook = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.crema, fontFamily, textAlign: "center" }}>
    <div
      style={{
        position: "absolute",
        top: 96,
        width: "100%",
        fontSize: 92,
        fontWeight: 800,
        letterSpacing: "-0.04em",
        lineHeight: 1.06,
        color: COLORS.tinta,
      }}
    >
      Profesores particulares
      <br />
      <span style={{ color: COLORS.azul }}>en Talavera</span>
    </div>
    <div style={{ position: "absolute", top: 392, width: "100%" }}>
      <span
        style={{
          display: "inline-block",
          padding: "16px 38px",
          borderRadius: 24,
          backgroundColor: COLORS.azul,
          color: COLORS.blanco,
          fontSize: 42,
          fontWeight: 700,
        }}
      >
        habilo.es
      </span>
    </div>
  </AbsoluteFill>
);
