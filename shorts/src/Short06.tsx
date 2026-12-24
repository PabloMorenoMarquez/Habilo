import { AbsoluteFill, Track, useVideoConfig } from "remotion";
import { escena, Gancho, ZonaMovil } from "./comun";
import { Cabecera2, Cierre2, MARCA } from "./marca";
import { COLORS, fontFamily, Phone } from "./ui";

// Short 06 (familias): encontrar profesor en Talavera en 3 pasos. 30,5 s.

const Apertura = escena(() => (
  <Gancho>
    Profe en <span style={{ color: MARCA.azul }}>Talavera</span> sin llamar a
    10 anuncios
  </Gancho>
));

const Busca = escena(() => (
  <>
    <Cabecera2 etiqueta="Paso 1" frase="Inglés, Lengua, Primaria, ESO…">
      Busca por materia
    </Cabecera2>
    <ZonaMovil>
      <Phone src="busqueda-2.png" desde={0} hasta={1000} inicio={0.8} duracion={5} />
    </ZonaMovil>
  </>
));

const Precio = escena(() => (
  <>
    <Cabecera2 etiqueta="Paso 2" frase="Cada anuncio dice cuánto cuesta la hora.">
      Mira el precio antes
    </Cabecera2>
    <ZonaMovil>
      <Phone src="busqueda-2.png" desde={1000} hasta={2200} inicio={0.8} duracion={5} />
    </ZonaMovil>
  </>
));

const Escribe = escena(() => (
  <>
    <Cabecera2 etiqueta="Paso 3" coral frase="Le cuentas qué necesitas y te contesta.">
      Escribe sin crear cuenta
    </Cabecera2>
    <ZonaMovil>
      <Phone src="contacto.png" hasta={0} />
    </ZonaMovil>
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="Profesores de Talavera con el precio a la vista."
    cta={
      <>
        Busca en habilo.es
        <br />
        Link en bio
      </>
    }
  >
    Menos llamadas.
    <br />
    Mejor profe.
  </Cierre2>
));

export const Short06 = () => {
  const { fps } = useVideoConfig();
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={2.5 * fps} style={fondo} />
        <Busca name="Paso 1" from={2.5 * fps} durationInFrames={7 * fps} style={fondo} />
        <Precio name="Paso 2" from={9.5 * fps} durationInFrames={7 * fps} style={fondo} />
        <Escribe name="Paso 3" from={16.5 * fps} durationInFrames={7 * fps} style={fondo} />
        <Final
          name="Cierre"
          from={23.5 * fps}
          durationInFrames={7 * fps}
          style={{ backgroundColor: MARCA.azul }}
        />
      </Track>
    </AbsoluteFill>
  );
};
