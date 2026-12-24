import { AbsoluteFill, Track } from "remotion";
import { escena, ZonaMovil } from "./comun";
import { GanchoFijo, Lista, Pop } from "./gancho";
import { Cabecera2, Cierre2, Fila2, MARCA } from "./marca";
import { COLORS, fontFamily, Phone, Rise } from "./ui";

// Short 13 (familias): «Va a suspender la recuperación si hace esto». 30 s.
// Guion: docs/growth/content/2026-12-12-shorts-13-15.md (sección Short 13).
// Los errores y el calendario salen del post «Cómo preparar la recuperación de la primera evaluación en enero».

const FPS = 30;
// Inicio de cada escena en segundos (el sonido se sincroniza con estos valores).
const T = { e1: 2, e2: 7.5, e3: 13, plan: 18.5, cierre: 24, fin: 30 };
export const DURACION_13 = T.fin * FPS;

const Apertura = escena(() => (
  <GanchoFijo tamano={124}>
    Va a suspender la recuperación <Pop>si hace esto</Pop>
  </GanchoFijo>
));

const Escena1 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Error 1"
      frase="En diciembre no funcionó."
    >
      Releer el tema
      <br />
      y ya está
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Releer y subrayar" tachado />
      </Rise>
      <Rise delay={1.8}>
        <Fila2 texto="Contarlo sin mirar" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena2 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Error 2"
      frase="No hay tiempo para repasarlo todo igual."
    >
      Empezar por
      <br />
      la página 1
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Todo el libro, en orden" tachado />
      </Rise>
      <Rise delay={1.8}>
        <Fila2 texto="Lo que más puntos costó" fuerte />
      </Rise>
    </Lista>
  </>
));

const Escena3 = escena(() => (
  <>
    <Cabecera2
      etiqueta="Error 3"
      frase="Es el mejor material que tiene."
    >
      Olvidarse del
      <br />
      examen suspendido
    </Cabecera2>
    <Lista>
      <Rise delay={0.8}>
        <Fila2 texto="Guardarlo en un cajón" tachado />
      </Rise>
      <Rise delay={1.8}>
        <Fila2 texto="Ver por qué falló cada una" fuerte />
      </Rise>
    </Lista>
  </>
));

const Plan = escena(() => (
  <>
    <Cabecera2
      etiqueta="El plan"
      coral
      frase="Contando hacia atrás desde el examen."
    >
      Tres semanas,
      <br />
      paso a paso
    </Cabecera2>
    <ZonaMovil>
      <Phone src="s13-blog-plan.png" desde={6140} hasta={6620} inicio={0.8} duracion={4} />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre2 promesa="Plan de tres semanas, en el blog." cta={<>habilo.es/blog</>}>
    Empieza por
    <br />
    el examen.
  </Cierre2>
));

const seg = (s: number) => Math.round(s * FPS);

export const Short13 = () => {
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={seg(T.e1)} style={fondo} />
        <Escena1 name="Error 1" from={seg(T.e1)} durationInFrames={seg(T.e2 - T.e1)} style={fondo} />
        <Escena2 name="Error 2" from={seg(T.e2)} durationInFrames={seg(T.e3 - T.e2)} style={fondo} />
        <Escena3 name="Error 3" from={seg(T.e3)} durationInFrames={seg(T.plan - T.e3)} style={fondo} />
        <Plan name="Calendario" from={seg(T.plan)} durationInFrames={seg(T.cierre - T.plan)} style={fondo} />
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
