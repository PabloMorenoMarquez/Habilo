import { AbsoluteFill, Track, useVideoConfig } from "remotion";
import { escena, Gancho, ZonaMovil } from "./comun";
import { Cabecera2, Cierre2, Fila2, MARCA } from "./marca";
import { COLORS, fontFamily, Phone, Rise, SAFE } from "./ui";

// Short 04 (profesores): publicar tus clases gratis y sin comisión. 36,5 s.
// Promesas sacadas de habilo.es/da-clases: gratis y sin comisión DURANTE LA FASE PILOTO.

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
  <Gancho>
    ¿Das clases particulares en{" "}
    <span style={{ color: MARCA.azul }}>Talavera</span>?
  </Gancho>
));

const Coste = escena(() => (
  <>
    <Cabecera2
      etiqueta="En Habilo"
      frase="Durante la fase piloto: sin cuota y sin comisión."
    >
      Publicar no te cuesta nada
    </Cabecera2>
    <Lista>
      <Rise delay={1.2}>
        <Fila2 texto="Cuota mensual: 0 €" />
      </Rise>
      <Rise delay={2.2}>
        <Fila2 texto="Comisión por clase: 0 €" />
      </Rise>
      <Rise delay={3.4}>
        <Fila2 texto="Lo que cobras: para ti" fuerte />
      </Rise>
    </Lista>
  </>
));

const Contacto = escena(() => (
  <>
    <Cabecera2 etiqueta="Directo" frase="Tu teléfono no se publica.">
      Las familias te escriben a ti
    </Cabecera2>
    <ZonaMovil>
      <Phone src="contacto.png" hasta={0} />
    </ZonaMovil>
  </>
));

const Decides = escena(() => (
  <>
    <Cabecera2 etiqueta="Tú decides" coral>
      Tu precio.
      <br />
      Tu horario.
    </Cabecera2>
    <Lista>
      <Rise delay={0.9}>
        <Fila2 texto="Materias y niveles" />
      </Rise>
      <Rise delay={1.7}>
        <Fila2 texto="Zona o clases online" />
      </Rise>
      <Rise delay={2.7}>
        <Fila2 texto="Y lo cambias cuando quieras" fuerte />
      </Rise>
    </Lista>
  </>
));

const Pasos = escena(() => (
  <>
    <Cabecera2 etiqueta="2 minutos" frase="Desde el móvil.">
      Así empiezas
    </Cabecera2>
    <Lista>
      <Rise delay={0.9}>
        <Fila2 texto="1. Entra con Google" />
      </Rise>
      <Rise delay={1.9}>
        <Fila2 texto="2. Pon ciudad y materias" />
      </Rise>
      <Rise delay={2.9}>
        <Fila2 texto="3. Publica tu anuncio" fuerte />
      </Rise>
    </Lista>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="Que las familias de tu zona te encuentren."
    cta={
      <>
        Busca habilo.es
        <br />y pulsa «Soy profesor»
      </>
    }
    nota="Gratis y sin comisión durante la fase piloto."
  >
    Tus clases, a la vista.
  </Cierre2>
));

export const Short04 = () => {
  const { fps } = useVideoConfig();
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={2.5 * fps} style={fondo} />
        <Coste name="Coste" from={2.5 * fps} durationInFrames={7 * fps} style={fondo} />
        <Contacto name="Contacto" from={9.5 * fps} durationInFrames={7 * fps} style={fondo} />
        <Decides name="Tú decides" from={16.5 * fps} durationInFrames={6 * fps} style={fondo} />
        <Pasos name="Pasos" from={22.5 * fps} durationInFrames={7 * fps} style={fondo} />
        <Final
          name="Cierre"
          from={29.5 * fps}
          durationInFrames={7 * fps}
          style={{ backgroundColor: MARCA.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
