import { Composition } from "remotion";
import { Short01 } from "./Short01";
import { Short02 } from "./Short02";
import { Short03 } from "./Short03";
import { Short04 } from "./Short04";
import { Short05 } from "./Short05";
import { Short06 } from "./Short06";
import { DURACION_07, Short07 } from "./Short07";
import { DURACION_08, Short08 } from "./Short08";
import { DURACION_09, Short09 } from "./Short09";
import { DURACION_10, Short10 } from "./Short10";
import { DURACION_11, Short11 } from "./Short11";
import { DURACION_12, Short12 } from "./Short12";
import { DURACION_13, Short13 } from "./Short13";
import { DURACION_14, Short14 } from "./Short14";
import { DURACION_15, Short15 } from "./Short15";
import { AnuncioFamilias } from "./AnuncioFamilias";
import { PortadaFacebook } from "./PortadaFacebook";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Short01"
        component={Short01}
        durationInFrames={1050}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short02"
        component={Short02}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short03"
        component={Short03}
        durationInFrames={1140}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* Tanda 04-06 (2026-11-21): logo nuevo. 04 y 05 para profesores, 06 para familias. */}
      <Composition
        id="Short04"
        component={Short04}
        durationInFrames={1095}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short05"
        component={Short05}
        durationInFrames={1095}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short06"
        component={Short06}
        durationInFrames={915}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Tanda 07-09 (2026-11-27). Cada archivo exporta su duración en fotogramas. */}
      <Composition
        id="Short07"
        component={Short07}
        durationInFrames={DURACION_07}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short08"
        component={Short08}
        durationInFrames={DURACION_08}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short09"
        component={Short09}
        durationInFrames={DURACION_09}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Tanda 10-12 (2026-12-05): Navidad. */}
      <Composition
        id="Short10"
        component={Short10}
        durationInFrames={DURACION_10}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short11"
        component={Short11}
        durationInFrames={DURACION_11}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short12"
        component={Short12}
        durationInFrames={DURACION_12}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Tanda 13-15 (2026-12-12): suspensos y recuperación. */}
      <Composition
        id="Short13"
        component={Short13}
        durationInFrames={DURACION_13}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short14"
        component={Short14}
        durationInFrames={DURACION_14}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short15"
        component={Short15}
        durationInFrames={DURACION_15}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Imagen del anuncio de Wallapop para familias (2026-12-05). */}
      <Composition
        id="AnuncioFamilias"
        component={AnuncioFamilias}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1080}
      />

      {/* Portada de la página de Facebook (2026-12-12). */}
      <Composition
        id="PortadaFacebook"
        component={PortadaFacebook}
        durationInFrames={1}
        fps={30}
        width={1640}
        height={720}
      />
    </>
  );
};
