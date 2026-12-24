import type React from "react";
import { AbsoluteFill, Interactive } from "remotion";
import { COLORS, Pill, Rise, SAFE } from "./ui";

export const titulo: React.CSSProperties = {
  fontSize: 96,
  fontWeight: 800,
  lineHeight: 1.06,
  letterSpacing: -2,
  color: COLORS.tinta,
  margin: 0,
};

export const apoyo: React.CSSProperties = {
  fontSize: 46,
  fontWeight: 500,
  lineHeight: 1.3,
  color: COLORS.tintaSuave,
  margin: 0,
};

/** Convierte un componente en una escena a pantalla completa editable en Studio. */
export const escena = (Component: React.FC) =>
  Interactive.create({
    Component,
    layout: "absolute-fill",
    schema: { ...Interactive.backgroundSchema },
  });

/** Cabecera de escena: píldora, título y frase de apoyo. */
export const Cabecera = ({
  etiqueta,
  children,
  frase,
  claro = false,
}: {
  readonly etiqueta: string;
  readonly children: React.ReactNode;
  readonly frase: string;
  readonly claro?: boolean;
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
      <Pill>{etiqueta}</Pill>
    </Rise>
    <Rise delay={0.12} style={{ marginTop: 30 }}>
      <Interactive.H1
        name="Título"
        style={{ ...titulo, color: claro ? COLORS.blanco : COLORS.tinta }}
      >
        {children}
      </Interactive.H1>
    </Rise>
    <Rise delay={0.3} style={{ marginTop: 26 }}>
      <Interactive.P
        name="Frase de apoyo"
        style={{
          ...apoyo,
          color: claro ? "rgba(255,255,255,0.8)" : COLORS.tintaSuave,
        }}
      >
        {frase}
      </Interactive.P>
    </Rise>
  </div>
);

/** Gancho de apertura: una sola frase enorme. */
export const Gancho = ({
  children,
  claro = false,
}: {
  readonly children: React.ReactNode;
  readonly claro?: boolean;
}) => (
  <AbsoluteFill
    style={{ justifyContent: "center", padding: `0 ${SAFE.side}px` }}
  >
    <Rise>
      <Interactive.H1
        name="Gancho"
        style={{
          ...titulo,
          fontSize: 150,
          letterSpacing: -4,
          color: claro ? COLORS.blanco : COLORS.tinta,
        }}
      >
        {children}
      </Interactive.H1>
    </Rise>
  </AbsoluteFill>
);

/** Cierre sobre fondo azul: lema, promesa, CTA y dominio. */
export const Cierre = ({
  children,
  promesa,
  cta,
}: {
  readonly children: React.ReactNode;
  readonly promesa: string;
  readonly cta: string;
}) => (
  <AbsoluteFill
    style={{ justifyContent: "center", padding: `0 ${SAFE.side}px` }}
  >
    <Rise>
      <Interactive.H1
        name="Lema"
        style={{
          ...titulo,
          color: COLORS.blanco,
          fontSize: 140,
          letterSpacing: -4,
        }}
      >
        {children}
      </Interactive.H1>
    </Rise>
    <Rise delay={0.5} style={{ marginTop: 44 }}>
      <Interactive.P
        name="Promesa"
        style={{ ...apoyo, fontSize: 54, color: "rgba(255,255,255,0.88)" }}
      >
        {promesa}
      </Interactive.P>
    </Rise>
    <Rise delay={1.6} style={{ marginTop: 80 }}>
      <Interactive.Div
        name="CTA"
        style={{
          display: "inline-block",
          backgroundColor: COLORS.blanco,
          color: COLORS.azul,
          fontSize: 50,
          fontWeight: 800,
          lineHeight: 1.2,
          padding: "34px 50px",
          borderRadius: 48,
        }}
      >
        {cta}
        <br />
        Link en bio
      </Interactive.Div>
    </Rise>
    <Rise delay={2.2} style={{ marginTop: 40 }}>
      <Interactive.Div
        name="Dominio"
        style={{ fontSize: 60, fontWeight: 800, color: COLORS.blanco }}
      >
        habilo.es
      </Interactive.Div>
    </Rise>
  </AbsoluteFill>
);

/** Móvil centrado bajo la cabecera; se sale por abajo a propósito. */
export const ZonaMovil = ({
  children,
}: {
  readonly children: React.ReactNode;
}) => (
  <Rise delay={0.4} style={{ position: "absolute", top: 860, left: 190 }}>
    {children}
  </Rise>
);
