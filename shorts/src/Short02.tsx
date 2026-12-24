import { AbsoluteFill, Interactive, Track, useVideoConfig } from "remotion";
import { Cabecera, Cierre, escena, Gancho, ZonaMovil } from "./comun";
import { COLORS, fontFamily, Phone, Rise, SAFE } from "./ui";

// Short 02: cuánto cuesta de verdad. 40 s.
// Cifras: los 6 servicios activos en Habilo cobran entre 8 y 17 €/h (API, 2026-11-14).
// 4 clases al mes: 1 h/semana = 32–68 €; 2 h/semana = 64–136 €.

const NOCHE = "#0B1424";

/** Tarjeta con la cuenta mensual: frecuencia arriba, rango grande debajo. */
const Cuenta = ({
  frecuencia,
  rango,
}: {
  readonly frecuencia: string;
  readonly rango: string;
}) => (
  <div
    style={{
      position: "absolute",
      top: 800,
      left: SAFE.side,
      right: SAFE.side,
    }}
  >
    <Rise delay={0.8}>
      <div
        style={{
          backgroundColor: COLORS.blanco,
          border: `3px solid ${COLORS.linea}`,
          borderRadius: 48,
          padding: "56px 56px 64px",
        }}
      >
        <Interactive.Div
          name="Frecuencia"
          style={{ fontSize: 50, fontWeight: 700, color: COLORS.tintaSuave }}
        >
          {frecuencia}
        </Interactive.Div>
        <Interactive.Div
          name="Rango"
          style={{
            marginTop: 20,
            fontSize: 150,
            fontWeight: 800,
            letterSpacing: -5,
            lineHeight: 1,
            color: COLORS.azul,
          }}
        >
          {rango}
        </Interactive.Div>
        <div
          style={{
            marginTop: 16,
            fontSize: 50,
            fontWeight: 700,
            color: COLORS.tinta,
          }}
        >
          € al mes
        </div>
      </div>
    </Rise>
    <Rise delay={2.2} style={{ marginTop: 34 }}>
      <div style={{ fontSize: 40, fontWeight: 500, color: COLORS.tintaSuave }}>
        4 semanas, a 8–17 € la hora.
      </div>
    </Rise>
  </div>
);

const Apertura = escena(() => (
  <Gancho claro>
    De 8 a 17 €
    <br />
    <span style={{ color: "#6EA8FF" }}>la hora</span>
  </Gancho>
));

const Dato = escena(() => (
  <>
    <Cabecera etiqueta="Dato real" frase="6 anuncios activos en Habilo esta semana.">
      Precio publicado, no promesa
    </Cabecera>
    <ZonaMovil>
      <Phone src="busqueda-larga.png" desde={700} hasta={2900} duracion={6.5} />
    </ZonaMovil>
  </>
));

const UnaHora = escena(() => (
  <>
    <Cabecera etiqueta="La cuenta" frase="Cuatro clases al mes.">
      1 hora a la semana
    </Cabecera>
    <Cuenta frecuencia="1 h / semana" rango="32–68" />
  </>
));

const DosHoras = escena(() => (
  <>
    <Cabecera
      etiqueta="La cuenta"
      frase="Y aún faltan desplazamiento y material."
    >
      2 horas a la semana
    </Cabecera>
    <Cuenta frecuencia="2 h / semana" rango="64–136" />
  </>
));

const Mira = escena(() => (
  <>
    <Cabecera etiqueta="Antes de escribir" frase="Calcula el mes completo.">
      Mira el precio primero
    </Cabecera>
    <ZonaMovil>
      <Phone src="servicio-largo.png" hasta={1230} inicio={0.8} duracion={3} />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre
    promesa="En Habilo el precio está publicado."
    cta="Calcula tu presupuesto en Habilo"
  >
    Compara antes de pagar.
  </Cierre>
));

export const Short02 = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura
          name="Gancho"
          durationInFrames={2.5 * fps}
          style={{ backgroundColor: NOCHE }}
        />
        <Dato
          name="Dato real"
          from={2.5 * fps}
          durationInFrames={8 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <UnaHora
          name="1 h a la semana"
          from={10.5 * fps}
          durationInFrames={9 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <DosHoras
          name="2 h a la semana"
          from={19.5 * fps}
          durationInFrames={9.5 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Mira
          name="Mira el precio"
          from={29 * fps}
          durationInFrames={5 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Final
          name="Cierre"
          from={34 * fps}
          durationInFrames={6 * fps}
          style={{ backgroundColor: COLORS.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
