import { AbsoluteFill, Track } from "remotion";
import { escena, ZonaMovil } from "./comun";
import { GanchoFijo, Lista, Pop } from "./gancho";
import { Cabecera2, Cierre2, Fila2, MARCA } from "./marca";
import { COLORS, fontFamily, Phone, Rise } from "./ui";

// Short 15 (familias): «¿Profe particular? No siempre». 29 s.
// Guion: docs/growth/content/2026-12-12-shorts-13-15.md (sección Short 15).
// Sin nombres ni fotos de profesores: s15-busqueda.png va difuminada.

const FPS = 30;
// Inicio de cada escena en segundos (el sonido se sincroniza con estos valores).
const T = { si: 2, no: 9, precios: 16, cierre: 22, fin: 29 };
export const DURACION_15 = T.fin * FPS;

const Apertura = escena(() => (
  <GanchoFijo>
    ¿Profe particular? <Pop>No siempre</Pop>
  </GanchoFijo>
));

const Si = escena(() => (
  <>
    <Cabecera2
      etiqueta="Sí"
      frase="Una o dos asignaturas concretas."
    >
      Suele
      <br />
      ayudar si…
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Estudia y no lo entiende" />
      </Rise>
      <Rise delay={1.7}>
        <Fila2 texto="Le falla la base" />
      </Rise>
      <Rise delay={2.6}>
        <Fila2 texto="En casa no podéis ayudarle" />
      </Rise>
    </Lista>
  </>
));

const No = escena(() => (
  <>
    <Cabecera2
      etiqueta="Todavía no"
      coral
      frase="Antes, habla con el tutor."
    >
      No es lo
      <br />
      primero si…
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Suspende casi todo" />
      </Rise>
      <Rise delay={1.7}>
        <Fila2 texto="No se sienta a estudiar" />
      </Rise>
      <Rise delay={2.6}>
        <Fila2 texto="Lo está pasando mal" />
      </Rise>
    </Lista>
  </>
));

const Precios = escena(() => (
  <>
    <Cabecera2
      etiqueta="¿Lo necesita?"
      coral
      frase="No hace falta crear una cuenta."
    >
      Mira precios
      <br />
      y escribe
    </Cabecera2>
    <ZonaMovil>
      <Phone src="s15-busqueda.png" desde={3560} hasta={4300} inicio={0.8} duracion={4.5} />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre2 promesa="Después, si hace falta, busca profe." cta={<>habilo.es</>}>
    Primero, saber
    <br />
    qué le pasa.
  </Cierre2>
));

const seg = (s: number) => Math.round(s * FPS);

export const Short15 = () => {
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={seg(T.si)} style={fondo} />
        <Si name="Sí" from={seg(T.si)} durationInFrames={seg(T.no - T.si)} style={fondo} />
        <No name="Todavía no" from={seg(T.no)} durationInFrames={seg(T.precios - T.no)} style={fondo} />
        <Precios name="Precios" from={seg(T.precios)} durationInFrames={seg(T.cierre - T.precios)} style={fondo} />
        <Final
          name="Cierre"
          from={seg(T.cierre)}
          durationInFrames={seg(T.fin - T.cierre)}
          style={{ backgroundColor: MARCA.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
