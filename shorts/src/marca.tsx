import type React from "react";
import { AbsoluteFill, Interactive } from "remotion";
import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";
import { apoyo, titulo } from "./comun";
import { COLORS, Rise, SAFE } from "./ui";

// Marca nueva (desde la tanda 04-06): la misma geometría que frontend/components/brand/logo.tsx.
const { fontFamily: fuenteMarca } = loadFont("normal", {
  weights: ["800"],
  subsets: ["latin"],
});

export const MARCA = {
  azul: "#005EE3",
  coral: "#FF6B4A",
};

/** Logo de Habilo: «h» con destello coral y la palabra «habilo». */
export const Logo = ({
  tamano = 64,
  claro = false,
}: {
  readonly tamano?: number;
  readonly claro?: boolean;
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: tamano * 0.28,
      fontFamily: fuenteMarca,
      fontWeight: 800,
      fontSize: tamano,
      lineHeight: 1,
      letterSpacing: tamano * -0.035,
      color: claro ? COLORS.blanco : COLORS.tinta,
    }}
  >
    <svg
      viewBox="40 18 142 154"
      style={{ height: tamano * 1.2, width: "auto" }}
      aria-hidden="true"
    >
      <path
        d="M58 50 V154 M58 124 C58 88 118 88 118 124 V154"
        fill="none"
        stroke={claro ? COLORS.blanco : MARCA.azul}
        strokeWidth={30}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M136 22 C140 50 150 60 178 64 C150 68 140 78 136 106 C132 78 122 68 94 64 C122 60 132 50 136 22Z"
        fill={MARCA.coral}
      />
    </svg>
    <span>habilo</span>
  </div>
);

/** Píldora con el color de la marca nueva. */
export const Etiqueta = ({
  children,
  coral = false,
}: {
  readonly children: React.ReactNode;
  readonly coral?: boolean;
}) => (
  <div
    style={{
      display: "inline-block",
      backgroundColor: coral ? MARCA.coral : MARCA.azul,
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

/** Cabecera de escena con la marca nueva: etiqueta, título y frase. */
export const Cabecera2 = ({
  etiqueta,
  children,
  frase,
  coral = false,
}: {
  readonly etiqueta: string;
  readonly children: React.ReactNode;
  readonly frase?: string;
  readonly coral?: boolean;
}) => (
  <div
    style={{
      position: "absolute",
      top: SAFE.top + 20,
      left: SAFE.side,
      right: SAFE.side,
    }}
  >
    <Rise>
      <Etiqueta coral={coral}>{etiqueta}</Etiqueta>
    </Rise>
    <Rise delay={0.12} style={{ marginTop: 30 }}>
      <Interactive.H1 name="Título" style={titulo}>
        {children}
      </Interactive.H1>
    </Rise>
    {frase ? (
      <Rise delay={0.3} style={{ marginTop: 26 }}>
        <Interactive.P name="Frase de apoyo" style={apoyo}>
          {frase}
        </Interactive.P>
      </Rise>
    ) : null}
  </div>
);

/** Fila de una lista: blanca, o azul si es la conclusión. */
export const Fila2 = ({
  texto,
  fuerte = false,
  tachado = false,
}: {
  readonly texto: React.ReactNode;
  readonly fuerte?: boolean;
  readonly tachado?: boolean;
}) => (
  <div
    style={{
      padding: "36px 44px",
      borderRadius: 32,
      backgroundColor: fuerte ? MARCA.azul : COLORS.blanco,
      color: fuerte ? COLORS.blanco : COLORS.tinta,
      border: fuerte ? "none" : `3px solid ${COLORS.linea}`,
      fontSize: 52,
      fontWeight: fuerte ? 800 : 700,
      textDecoration: tachado ? "line-through" : "none",
      textDecorationColor: MARCA.coral,
      textDecorationThickness: 6,
    }}
  >
    {texto}
  </div>
);

/** Cierre sobre azul de marca: logo, lema, promesa, CTA, dominio y nota opcional. */
export const Cierre2 = ({
  children,
  promesa,
  cta,
  nota,
}: {
  readonly children: React.ReactNode;
  readonly promesa: string;
  readonly cta: React.ReactNode;
  readonly nota?: string;
}) => (
  <AbsoluteFill
    style={{
      justifyContent: "center",
      padding: `${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px`,
    }}
  >
    <Rise>
      <Logo tamano={72} claro />
    </Rise>
    <Rise delay={0.25} style={{ marginTop: 60 }}>
      <Interactive.H1
        name="Lema"
        style={{ ...titulo, color: COLORS.blanco, fontSize: 124, letterSpacing: -4 }}
      >
        {children}
      </Interactive.H1>
    </Rise>
    <Rise delay={0.7} style={{ marginTop: 40 }}>
      <Interactive.P
        name="Promesa"
        style={{ ...apoyo, fontSize: 52, color: "rgba(255,255,255,0.9)" }}
      >
        {promesa}
      </Interactive.P>
    </Rise>
    <Rise delay={1.6} style={{ marginTop: 64 }}>
      <Interactive.Div
        name="CTA"
        style={{
          display: "inline-block",
          backgroundColor: COLORS.blanco,
          color: MARCA.azul,
          fontSize: 50,
          fontWeight: 800,
          lineHeight: 1.25,
          padding: "34px 50px",
          borderRadius: 48,
        }}
      >
        {cta}
      </Interactive.Div>
    </Rise>
    {nota ? (
      <Rise delay={2.2} style={{ marginTop: 36 }}>
        <Interactive.P
          name="Nota"
          style={{ ...apoyo, fontSize: 36, color: "rgba(255,255,255,0.75)" }}
        >
          {nota}
        </Interactive.P>
      </Rise>
    ) : null}
  </AbsoluteFill>
);
