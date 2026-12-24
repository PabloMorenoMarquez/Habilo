import { AbsoluteFill, Track, useVideoConfig } from "remotion";
import { Cabecera, Cierre, escena, Gancho, ZonaMovil } from "./comun";
import { COLORS, fontFamily, Phone, Rise, SAFE } from "./ui";

// Short 01: los 3 errores al buscar profesor. 35 s.

const Fila = ({
  texto,
  fuerte = false,
}: {
  readonly texto: string;
  readonly fuerte?: boolean;
}) => (
  <div
    style={{
      padding: "38px 44px",
      borderRadius: 32,
      backgroundColor: fuerte ? COLORS.azul : COLORS.blanco,
      color: fuerte ? COLORS.blanco : COLORS.tinta,
      border: fuerte ? "none" : `3px solid ${COLORS.linea}`,
      fontSize: 52,
      fontWeight: fuerte ? 800 : 700,
    }}
  >
    {texto}
  </div>
);

const Apertura = escena(() => (
  <Gancho>
    No busques profesor por <span style={{ color: COLORS.azul }}>precio</span>
  </Gancho>
));

const Error1 = escena(() => (
  <>
    <Cabecera
      etiqueta="Error 1"
      frase="Primaria y Bachillerato no son el mismo trabajo."
    >
      Comparar niveles distintos
    </Cabecera>
    <ZonaMovil>
      <Phone src="busqueda-larga.png" desde={600} hasta={2250} duracion={6.5} />
    </ZonaMovil>
  </>
));

const Error2 = escena(() => (
  <>
    <Cabecera etiqueta="Error 2" frase="El precio por hora no es lo que pagas.">
      Mirar solo la hora
    </Cabecera>
    <div
      style={{
        position: "absolute",
        top: 760,
        left: SAFE.side,
        right: SAFE.side,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <Rise delay={0.8}>
        <Fila texto="Precio por hora" />
      </Rise>
      <Rise delay={2}>
        <Fila texto="+ Desplazamiento" />
      </Rise>
      <Rise delay={3}>
        <Fila texto="+ Material" />
      </Rise>
      <Rise delay={4}>
        <Fila texto="+ Clases extra" />
      </Rise>
      <Rise delay={5.3}>
        <Fila texto="= Lo que pagas de verdad" fuerte />
      </Rise>
    </div>
  </>
));

const Error3 = escena(() => (
  <>
    <Cabecera etiqueta="Error 3" frase="Una clase suelta te dice más que diez.">
      Pagar un bono sin probar
    </Cabecera>
    <ZonaMovil>
      <Phone src="servicio-largo.png" hasta={1230} inicio={1} duracion={5} />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre
    promesa="En Habilo ves el precio antes de contactar."
    cta="Busca en Habilo"
  >
    Compara 3.
    <br />
    Elige 1.
  </Cierre>
));

export const Short01 = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura
          name="Gancho"
          durationInFrames={2.5 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Error1
          name="Error 1"
          from={2.5 * fps}
          durationInFrames={8 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Error2
          name="Error 2"
          from={10.5 * fps}
          durationInFrames={8 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Error3
          name="Error 3"
          from={18.5 * fps}
          durationInFrames={8.5 * fps}
          style={{ backgroundColor: COLORS.crema }}
        />
        <Final
          name="Cierre"
          from={27 * fps}
          durationInFrames={8 * fps}
          style={{ backgroundColor: COLORS.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
