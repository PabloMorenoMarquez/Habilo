import { AbsoluteFill } from "remotion";
import { titulo } from "./comun";
import { Logo, MARCA } from "./marca";
import { COLORS, fontFamily } from "./ui";

// Imagen del anuncio de Wallapop para familias (5/12/2026). 1080x1080, un solo fotograma.
// Datos comprobados ese día en producción: 8 anuncios activos, de 8 a 17 €/h; contacto sin crear cuenta.

const Fila = ({ texto, fuerte = false }: { readonly texto: string; readonly fuerte?: boolean }) => (
  <div
    style={{
      padding: "18px 32px",
      borderRadius: 26,
      backgroundColor: fuerte ? MARCA.azul : COLORS.blanco,
      color: fuerte ? COLORS.blanco : COLORS.tinta,
      border: fuerte ? "none" : `3px solid ${COLORS.linea}`,
      fontSize: 38,
      fontWeight: fuerte ? 800 : 700,
    }}
  >
    {texto}
  </div>
);

export const AnuncioFamilias = () => (
  <AbsoluteFill style={{ fontFamily, backgroundColor: COLORS.crema, padding: "64px 80px 60px" }}>
    <Logo tamano={58} />
    <h1 style={{ ...titulo, fontSize: 84, letterSpacing: -3, marginTop: 40 }}>
      Profesores particulares en <span style={{ color: MARCA.azul }}>Talavera</span>
    </h1>
    <div
      style={{
        alignSelf: "flex-start",
        marginTop: 28,
        backgroundColor: MARCA.coral,
        color: COLORS.blanco,
        fontSize: 46,
        fontWeight: 800,
        padding: "14px 30px",
        borderRadius: 999,
      }}
    >
      Desde 8 €/h
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 32 }}>
      <Fila texto="Ves el precio antes de escribir" />
      <Fila texto="Apoyo escolar, Primaria, ESO e idiomas" />
      <Fila texto="Contacta sin crear cuenta" fuerte />
    </div>
    <div
      style={{
        marginTop: "auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 40,
        fontWeight: 700,
        color: COLORS.tintaSuave,
      }}
    >
      <span>Gratis para las familias</span>
      <span style={{ color: MARCA.azul, fontWeight: 800, fontSize: 52 }}>habilo.es</span>
    </div>
  </AbsoluteFill>
);
