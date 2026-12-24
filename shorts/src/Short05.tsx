import { AbsoluteFill, Track, useVideoConfig } from "remotion";
import { escena, Gancho, ZonaMovil } from "./comun";
import { Cabecera2, Cierre2, MARCA } from "./marca";
import { COLORS, fontFamily, Phone, Rise, SAFE } from "./ui";

// Short 05 (profesores): pide opiniones a tus alumnos con tu enlace de Habilo. 37,5 s.
// La reseña que se enseña es un EJEMPLO y lo pone en pantalla: no hay reseñas reales todavía.

const Burbuja = () => (
  <div
    style={{
      position: "absolute",
      top: 840,
      left: SAFE.side,
      right: SAFE.side + 40,
    }}
  >
    <Rise delay={1}>
      <div
        style={{
          backgroundColor: "#DCF8C6",
          color: COLORS.tinta,
          borderRadius: "36px 36px 36px 8px",
          padding: "40px 44px",
          fontSize: 46,
          fontWeight: 500,
          lineHeight: 1.35,
          boxShadow: "0 20px 50px rgba(15, 27, 45, 0.12)",
        }}
      >
        Hola, estoy en Habilo. Si te están sirviendo mis clases, ¿me dejas una
        opinión? Son dos minutos:
        <br />
        <span style={{ color: MARCA.azul, fontWeight: 700 }}>
          habilo.es/opina/…
        </span>
      </div>
    </Rise>
    <Rise delay={2.6} style={{ marginTop: 28, textAlign: "right" }}>
      <div
        style={{
          display: "inline-block",
          backgroundColor: COLORS.blanco,
          border: `3px solid ${COLORS.linea}`,
          borderRadius: "36px 36px 8px 36px",
          padding: "28px 40px",
          fontSize: 46,
          fontWeight: 700,
        }}
      >
        ¡Claro! 😊
      </div>
    </Rise>
  </div>
);

const ResenaEjemplo = () => (
  <div
    style={{
      position: "absolute",
      top: 860,
      left: SAFE.side,
      right: SAFE.side,
    }}
  >
    <Rise delay={0.9}>
      <div
        style={{
          backgroundColor: COLORS.blanco,
          border: `3px solid ${COLORS.linea}`,
          borderRadius: 40,
          padding: "48px 50px",
          boxShadow: "0 30px 70px rgba(15, 27, 45, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 64, color: "#F5A524", letterSpacing: 6 }}>
            ★★★★★
          </span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.tintaSuave,
              border: `2px solid ${COLORS.linea}`,
              borderRadius: 999,
              padding: "8px 22px",
            }}
          >
            Ejemplo
          </span>
        </div>
        <p
          style={{
            fontSize: 50,
            fontWeight: 700,
            lineHeight: 1.3,
            color: COLORS.tinta,
            margin: "30px 0 0",
          }}
        >
          «Explica con mucha paciencia y se nota el progreso.»
        </p>
        <p
          style={{
            fontSize: 38,
            fontWeight: 500,
            color: COLORS.tintaSuave,
            margin: "28px 0 0",
          }}
        >
          Marta G. · madre de alumno
        </p>
        <p
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: MARCA.azul,
            margin: "14px 0 0",
          }}
        >
          ✓ Revisada por Habilo
        </p>
      </div>
    </Rise>
  </div>
);

const Apertura = escena(() => (
  <Gancho>
    El boca a boca no sale en <span style={{ color: MARCA.azul }}>Google</span>
  </Gancho>
));

const Problema = escena(() => (
  <>
    <Cabecera2
      etiqueta="El problema"
      frase="Una familia nueva no conoce a tus alumnos."
    >
      Sin opiniones, eres un anuncio más
    </Cabecera2>
    <ZonaMovil>
      <Phone src="busqueda-2.png" desde={1000} hasta={1080} inicio={0.6} duracion={4} />
    </ZonaMovil>
  </>
));

const Enlace = escena(() => (
  <>
    <Cabecera2 etiqueta="Nuevo en Habilo" coral frase="Se lo mandas por WhatsApp.">
      Tu enlace de opiniones
    </Cabecera2>
    <Burbuja />
  </>
));

const SinCuenta = escena(() => (
  <>
    <Cabecera2 etiqueta="2 minutos" frase="Ni contraseñas ni registros.">
      Opinan sin crear cuenta
    </Cabecera2>
    <ZonaMovil>
      <Phone src="opina.png" hasta={700} inicio={1} duracion={4.5} />
    </ZonaMovil>
  </>
));

const Revisadas = escena(() => (
  <>
    <Cabecera2
      etiqueta="En tu perfil"
      frase="Habilo revisa cada opinión antes de publicarla."
    >
      Y se ven en tu perfil
    </Cabecera2>
    <ResenaEjemplo />
  </>
));

const Final = escena(() => (
  <Cierre2
    promesa="Crea tu perfil gratis y pide tu primera opinión."
    cta={
      <>
        Busca habilo.es
        <br />y pulsa «Soy profesor»
      </>
    }
    nota="Gratis y sin comisión durante la fase piloto."
  >
    Que se vea lo bueno.
  </Cierre2>
));

export const Short05 = () => {
  const { fps } = useVideoConfig();
  const fondo = { backgroundColor: COLORS.crema };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema }}>
      <Track name="Escenas">
        <Apertura name="Gancho" durationInFrames={2.5 * fps} style={fondo} />
        <Problema name="Problema" from={2.5 * fps} durationInFrames={5 * fps} style={fondo} />
        <Enlace name="Enlace" from={7.5 * fps} durationInFrames={8 * fps} style={fondo} />
        <SinCuenta name="Sin cuenta" from={15.5 * fps} durationInFrames={7 * fps} style={fondo} />
        <Revisadas name="Revisadas" from={22.5 * fps} durationInFrames={7 * fps} style={fondo} />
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
