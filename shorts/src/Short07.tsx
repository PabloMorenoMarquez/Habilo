import { AbsoluteFill, Easing, Interactive, interpolate, Track, useCurrentFrame, useVideoConfig } from "remotion";
import { escena, titulo, ZonaMovil } from "./comun";
import { Cabecera2, Cierre2, Fila2, MARCA } from "./marca";
import { COLORS, fontFamily, Phone, Rise, SAFE } from "./ui";

// Short 07 (profesores): publica tus clases antes de diciembre. 28 s.
// Guion: docs/growth/content/2026-11-27-shorts-07-09.md (sección 07).
// Promesas sacadas de habilo.es/da-clases: gratis y sin comisión DURANTE LA FASE PILOTO.
// Sin nombres, fotos ni reseñas de profesores: s07-busqueda.png (scripts/capturas-07.mjs, 27/11) va difuminada.

const FPS = 30;

// Inicio de cada escena en segundos (el sonido se monta a partir de estos tiempos).
const T = { gancho: 0, porQue: 2, encuentren: 8, pasos: 14, cierre: 20, fin: 28 };

export const DURACION_07 = T.fin * FPS; // 840 fotogramas

/**
 * Gancho fijo: legible desde el fotograma 0 (sin Rise ni fundido).
 * Solo la palabra resaltada hace un «pop» de escala 1 → 1,06 → 1 entre 0,15 y 0,45 s.
 */
const GanchoFijo = ({
  antes,
  resaltada,
  despues = "",
}: {
  readonly antes: React.ReactNode;
  readonly resaltada: string;
  readonly despues?: string;
}) => {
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
    <AbsoluteFill style={{ justifyContent: "center", padding: `0 ${SAFE.side}px` }}>
      <Interactive.H1
        name="Gancho"
        style={{ ...titulo, fontSize: 150, fontWeight: 800, letterSpacing: -4 }}
      >
        {antes}
        <span
          style={{
            display: "inline-block",
            color: MARCA.azul,
            transform: `scale(${escala})`,
            transformOrigin: "left center",
          }}
        >
          {resaltada}
        </span>
        {despues}
      </Interactive.H1>
    </AbsoluteFill>
  );
};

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
  // Salto manual para que «de» no se quede solo en una línea: Publica tus / clases / antes de / diciembre.
  <GanchoFijo
    antes={
      <>
        Publica tus clases
        <br />
        antes de{" "}
      </>
    }
    resaltada="diciembre"
  />
));

const PorQue = escena(() => (
  <>
    <Cabecera2
      etiqueta="Por qué ahora"
      frase="Tras la 1.ª evaluación, muchas familias buscan refuerzo."
    >
      En diciembre llegan las notas
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Notas de la 1.ª evaluación" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="Familias buscando profe" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="¿Te encuentran a ti?" fuerte />
      </Rise>
    </Lista>
  </>
));

const Encuentren = escena(() => (
  <>
    <Cabecera2
      etiqueta="En Habilo"
      frase="Las familias buscan por materia y ven tu precio."
    >
      Que te encuentren
    </Cabecera2>
    <ZonaMovil>
      <Phone src="s07-busqueda.png" desde={1060} hasta={2060} inicio={0.6} duracion={5} />
    </ZonaMovil>
  </>
));

const Pasos = escena(() => (
  <>
    <Cabecera2
      etiqueta="2 minutos"
      coral
      frase="Gratis y sin comisión durante la fase piloto."
    >
      Así empiezas
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="1. Entra con Google" />
      </Rise>
      <Rise delay={1.5}>
        <Fila2 texto="2. Ciudad y materias" />
      </Rise>
      <Rise delay={2.3}>
        <Fila2 texto="3. Publica tu anuncio" fuerte />
      </Rise>
    </Lista>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="Publica tus clases en Talavera."
    cta={
      <>
        Busca habilo.es
        <br />y pulsa «Soy profesor»
      </>
    }
    nota="Gratis y sin comisión durante la fase piloto."
  >
    Que te encuentren en diciembre.
  </Cierre2>
));

export const Short07 = () => {
  const { fps } = useVideoConfig();
  const fondo = { backgroundColor: COLORS.crema };
  const tramo = (a: number, b: number) => ({ from: a * fps, durationInFrames: (b - a) * fps });
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" {...tramo(T.gancho, T.porQue)} style={fondo} />
        <PorQue name="Por qué ahora" {...tramo(T.porQue, T.encuentren)} style={fondo} />
        <Encuentren name="Que te encuentren" {...tramo(T.encuentren, T.pasos)} style={fondo} />
        <Pasos name="Así empiezas" {...tramo(T.pasos, T.cierre)} style={fondo} />
        <Final
          name="Cierre"
          {...tramo(T.cierre, T.fin)}
          style={{ backgroundColor: MARCA.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
