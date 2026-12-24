import { AbsoluteFill, Track } from "remotion";
import { escena } from "./comun";
import { GanchoFijo, Lista, Pop } from "./gancho";
import { Cabecera2, Cierre2, Fila2, MARCA } from "./marca";
import { COLORS, fontFamily, Rise } from "./ui";

// Short 14 (familias): «Ha suspendido. No le digas esto». 28 s.
// Guion: docs/growth/content/2026-12-12-shorts-13-15.md (sección Short 14).
// Las ideas salen del post «Mi hijo ha suspendido la primera evaluación: qué hacer».

const FPS = 30;
// Inicio de cada escena en segundos (el sonido se sincroniza con estos valores).
const T = { e1: 2, e2: 8, e3: 14, cierre: 20.5, fin: 28 };
export const DURACION_14 = T.fin * FPS;

const Apertura = escena(() => (
  <GanchoFijo tamano={116}>
    Ha suspendido. <Pop>No le digas esto</Pop>
  </GanchoFijo>
));

const Escena1 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Frase 1"
      frase="Mejor, una pregunta."
    >
      Suena a
      <br />
      reproche
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="¿Cómo has podido suspender?" tachado />
      </Rise>
      <Rise delay={2}>
        <Fila2 texto="¿Qué crees que ha pasado?" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena2 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Frase 2"
      frase="Castigado no aprende más."
    >
      Solo es
      <br />
      un castigo
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Te quedas sin Navidad" tachado />
      </Rise>
      <Rise delay={2}>
        <Fila2 texto="Miramos juntos los exámenes" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena3 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Frase 3"
      coral
      frase="Una nota no dice nada de su inteligencia."
    >
      Le pone
      <br />
      una etiqueta
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="No vales para Mates" tachado />
      </Rise>
      <Rise delay={2}>
        <Fila2 texto="¿Qué parte no te sale?" fuerte />
      </Rise>
    </Lista>
  </>
));

const Final = escena(() => (
  <Cierre2 promesa="Qué hacer ahora, en el blog." cta={<>habilo.es/blog</>}>
    Un suspenso no
    <br />
    decide el curso.
  </Cierre2>
));

const seg = (s: number) => Math.round(s * FPS);

export const Short14 = () => {
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={seg(T.e1)} style={fondo} />
        <Escena1 name="Frase 1" from={seg(T.e1)} durationInFrames={seg(T.e2 - T.e1)} style={fondo} />
        <Escena2 name="Frase 2" from={seg(T.e2)} durationInFrames={seg(T.e3 - T.e2)} style={fondo} />
        <Escena3 name="Frase 3" from={seg(T.e3)} durationInFrames={seg(T.cierre - T.e3)} style={fondo} />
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
