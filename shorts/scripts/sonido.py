"""Pista de efectos (Earshot) para los shorts 04-15 y mezcla con el MP4.

Uso, con el Python del entorno de Earshot (numpy + soundfile):
  python scripts/sonido.py <carpeta_kit> <ffmpeg> 04 05 06 07 08 09

<carpeta_kit>: salida de `earshot kit render kit.json --out kit` (preset calm) + `sting.wav`
               (`earshot sfx render logo_sting/soft_bloom -o kit/sting.wav`).
<ffmpeg>:     un ffmpeg, p. ej. el de Remotion (`npx remotion ffmpeg`), pasado como ruta o "remotion".

Los tiempos salen del código de cada short: inicio de escena + `delay` de cada `Rise`.
Escribe out/habilo-short-NN-efectos.wav y out/habilo-short-NN-sonido.mp4 (vídeo copiado, audio AAC).
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000
KIT = Path(sys.argv[1])
FFMPEG = sys.argv[2]
OUT = Path(__file__).resolve().parent.parent / "out"
LOCK = json.loads((KIT / "kit.lock.json").read_text(encoding="utf-8"))

# Un poco de retraso sobre el `delay`: el Rise tarda ~0,1 s en hacerse visible.
VIS = 0.06


def escena_cabecera(t, frase=True):
    """Corte de escena: whoosh que culmina en el corte, pop de la etiqueta y nota del título."""
    ev = [("whoosh.short", t, 0), ("pop", t + VIS, 0), ("text", t + 0.12 + VIS, 0)]
    return ev


def lista(t, delays, fuerte_ultima=True):
    ev = []
    for i, d in enumerate(delays):
        ultima = i == len(delays) - 1
        if ultima and fuerte_ultima:
            ev.append(("bell", t + d + VIS, 0))
        else:
            ev.append(("tick", t + d + VIS, 0))
    return ev


def movil(t, delay=0.4):
    return [("land", t + delay + VIS, 0)]


def cierre(t):
    return [
        ("whoosh.long", t, 0),
        ("sting", t + VIS, 0),
        ("text", t + 0.25 + VIS, 0),
        ("click.confirm", t + 1.6 + VIS, 0),
    ]


def gancho():
    return [("land.light", VIS, 0), ("text", 0.1 + VIS, 0)]


def gancho_fijo():
    """Gancho de 07-09: texto fijo desde el fotograma 0 y pop de escala en una palabra
    (empieza a 0,15 s, pico a 0,30 s). Sin whoosh: el vídeo arranca ya con el texto."""
    return [("land.light", 0.02, 0), ("pop", 0.15 + VIS, 0)]


LINEAS = {
    # Short 04: escenas en 0 / 2,5 / 9,5 / 16,5 / 22,5 / 29,5 (fin 36,5)
    "04": (
        36.5,
        gancho()
        + escena_cabecera(2.5) + lista(2.5, [1.2, 2.2, 3.4])
        + escena_cabecera(9.5) + movil(9.5)
        + escena_cabecera(16.5) + lista(16.5, [0.9, 1.7, 2.7])
        + escena_cabecera(22.5) + lista(22.5, [0.9, 1.9, 2.9])
        + cierre(29.5),
    ),
    # Short 05: escenas en 0 / 2,5 / 7,5 / 15,5 / 22,5 / 29,5 (fin 36,5)
    "05": (
        36.5,
        gancho()
        + escena_cabecera(2.5) + movil(2.5)
        + escena_cabecera(7.5) + [("pop", 7.5 + 1.0 + VIS, 1), ("click", 7.5 + 2.6 + VIS, 0)]
        + escena_cabecera(15.5) + movil(15.5)
        + escena_cabecera(22.5) + [("land", 22.5 + 0.9 + VIS, 1), ("bell", 22.5 + 1.1 + VIS, 0)]
        + cierre(29.5),
    ),
    # Short 06: escenas en 0 / 2,5 / 9,5 / 16,5 / 23,5 (fin 30,5)
    "06": (
        30.5,
        gancho()
        + escena_cabecera(2.5) + movil(2.5)
        + escena_cabecera(9.5) + movil(9.5)
        + escena_cabecera(16.5) + movil(16.5)
        + cierre(23.5),
    ),
    # Short 07: escenas en 0 / 2 / 8 / 14 / 20 (fin 28). Cierre2 con nota (2,2 s).
    "07": (
        28.0,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.5, 2.3])
        + escena_cabecera(8) + movil(8)
        + escena_cabecera(14) + lista(14, [0.8, 1.5, 2.3])
        + cierre(20),
    ),
    # Short 08: escenas en 0 / 2 / 8 / 14 / 21 (fin 29). Paso 2: fila tachada + fila fuerte.
    "08": (
        29.0,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.5, 2.3])
        + escena_cabecera(8) + lista(8, [0.8, 1.8])
        + escena_cabecera(14) + movil(14)
        + cierre(21),
    ),
    # Short 09: escenas en 0 / 2 / 8 / 14 / 21 (fin 29).
    "09": (
        29.0,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.5, 2.3])
        + escena_cabecera(8) + movil(8)
        + escena_cabecera(14) + lista(14, [0.8, 1.8])
        + cierre(21),
    ),
    # Short 10: escenas en 0 / 2 / 8 / 14 / 21 (fin 29). Paso 3: móvil con la tabla del post.
    "10": (
        29.0,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.5, 2.3])
        + escena_cabecera(8) + lista(8, [0.8, 1.5, 2.3])
        + escena_cabecera(14) + movil(14)
        + cierre(21),
    ),
    # Short 11: escenas en 0 / 2 / 8 / 14 / 20 (fin 28). Cierre2 con nota.
    "11": (
        28.0,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.5, 2.3])
        + escena_cabecera(8) + movil(8)
        + escena_cabecera(14) + lista(14, [0.8, 1.5, 2.3])
        + cierre(20),
    ),
    # Short 12: escenas en 0 / 2 / 8 / 14 / 21 (fin 29). Errores 1 y 2: fila tachada + fila fuerte.
    "12": (
        29.0,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.8])
        + escena_cabecera(8) + lista(8, [0.8, 1.8])
        + escena_cabecera(14) + movil(14)
        + cierre(21),
    ),
    # Short 13: escenas en 0 / 2 / 7,5 / 13 / 18,5 (móvil) / 24 (fin 30)
    "13": (
        30,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.8])
        + escena_cabecera(7.5) + lista(7.5, [0.8, 1.8])
        + escena_cabecera(13) + lista(13, [0.8, 1.8])
        + escena_cabecera(18.5) + movil(18.5)
        + cierre(24),
    ),
    # Short 14: escenas en 0 / 2 / 8 / 14 / 20,5 (fin 28)
    "14": (
        28,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 2])
        + escena_cabecera(8) + lista(8, [0.8, 2])
        + escena_cabecera(14) + lista(14, [0.8, 2])
        + cierre(20.5),
    ),
    # Short 15: escenas en 0 / 2 / 9 / 16 (móvil) / 22 (fin 29). Las listas no acaban en conclusión.
    "15": (
        29,
        gancho_fijo()
        + escena_cabecera(2) + lista(2, [0.8, 1.7, 2.6], False)
        + escena_cabecera(9) + lista(9, [0.8, 1.7, 2.6], False)
        + escena_cabecera(16) + movil(16)
        + cierre(22),
    ),
}

# Nivel extra por papel sobre el `level_db` del kit (dB). El conjunto queda por debajo de la
# música que se añada en la app.
AJUSTE = {"text": -2.0, "bell": -2.0, "sting": -4.0, "whoosh.short": -2.0}


def cargar(path):
    data, sr = sf.read(path, dtype="float32", always_2d=True)
    assert sr == SR, (path, sr)
    return data.mean(axis=1)


class Banco:
    def __init__(self):
        self.uso = {}

    def toma(self, rol):
        if rol == "sting":
            return cargar(KIT / "sting.wav"), 0.139, 0.298, "onset", -6.0
        r = LOCK["roles"][rol]
        # Solo las variantes presentes en la carpeta: el kit guardado no las tiene todas.
        takes = [t for t in r["takes"] if (KIT / t["file"]).exists()]
        i = self.uso.get(rol, 0)
        self.uso[rol] = i + 1
        t = takes[i % len(takes)]
        return cargar(KIT / t["file"]), t["onset_s"], t["peak_s"], r["align"], r["level_db"]


def pista(dur, eventos):
    buf = np.zeros(int(dur * SR) + SR, dtype=np.float32)
    banco = Banco()
    for rol, t, _ in sorted(eventos, key=lambda e: e[1]):
        audio, onset, peak, align, nivel = banco.toma(rol)
        ancla = peak if align == "peak" else onset
        inicio = int(round((t - ancla) * SR))
        if inicio < 0:
            audio = audio[-inicio:]
            inicio = 0
        g = 10 ** ((nivel + AJUSTE.get(rol, 0.0)) / 20)
        fin = min(len(buf), inicio + len(audio))
        buf[inicio:fin] += audio[: fin - inicio] * g
    buf = buf[: int(dur * SR)]
    pico = float(np.max(np.abs(buf))) or 1.0
    buf *= 10 ** (-3 / 20) / pico  # pico a -3 dBFS
    # Fundido final de 0,3 s para no cortar colas.
    n = int(0.3 * SR)
    buf[-n:] *= np.linspace(1, 0, n, dtype=np.float32)
    return buf


# Música de fondo: bucles de Earshot (`earshot make --sound bed/warm --dur 36.5 --lufs -26
# -o kit/bed-warm-36.5.wav`). Se recortan a la duración del vídeo con fundido de entrada y salida.
FONDO = {
    "04": "bed-warm-36.5.wav",
    "05": "bed-warm-36.5.wav",
    "06": "bed-playful-36.5.wav",
    # 07 y 09 hablan a profesores (warm); 08 a familias (playful). Los bucles de 36,5 s se recortan.
    "07": "bed-warm-36.5.wav",
    "08": "bed-playful-36.5.wav",
    "09": "bed-warm-36.5.wav",
    # 10 y 12, familias (playful); 11, profesores (warm).
    "10": "bed-playful-36.5.wav",
    "11": "bed-warm-36.5.wav",
    "12": "bed-playful-36.5.wav",
    # 13-15, familias.
    "13": "bed-playful-36.5.wav",
    "14": "bed-playful-36.5.wav",
    "15": "bed-playful-36.5.wav",
}
FONDO_DB = 3.0  # ganancia del fondo: queda ~6 dB por debajo de los efectos


def con_fondo(nn, efectos):
    ruta = KIT / FONDO[nn]
    if not ruta.exists():
        return efectos
    fondo = cargar(ruta)[: len(efectos)]
    if len(fondo) < len(efectos):
        fondo = np.pad(fondo, (0, len(efectos) - len(fondo)))
    fondo = fondo * 10 ** (FONDO_DB / 20)
    n_in, n_out = int(0.4 * SR), int(1.5 * SR)
    fondo[:n_in] *= np.linspace(0, 1, n_in, dtype=np.float32)
    fondo[-n_out:] *= np.linspace(1, 0, n_out, dtype=np.float32)
    mezcla = efectos + fondo
    pico = float(np.max(np.abs(mezcla)))
    if pico > 10 ** (-1 / 20):  # nunca por encima de -1 dBFS
        mezcla *= 10 ** (-1 / 20) / pico
    return mezcla


def ffmpeg_cmd():
    return ["npx", "remotion", "ffmpeg"] if FFMPEG == "remotion" else [FFMPEG]


for nn in sys.argv[3:]:
    dur, eventos = LINEAS[nn]
    wav = OUT / f"habilo-short-{nn}-efectos.wav"
    audio = con_fondo(nn, pista(dur, eventos))
    sf.write(wav, np.stack([audio] * 2, axis=1), SR, subtype="PCM_24")
    mp4 = OUT / f"habilo-short-{nn}.mp4"
    destino = OUT / f"habilo-short-{nn}-sonido.mp4"
    subprocess.run(
        ffmpeg_cmd()
        + ["-v", "error", "-y", "-i", str(mp4), "-i", str(wav), "-map", "0:v", "-map", "1:a",
           # Volumen de redes: -16 LUFS integrados, pico real <= -1,5 dBTP.
           "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000",
           "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", str(destino)],
        check=True,
        shell=(FFMPEG == "remotion"),
    )
    print(nn, len(eventos), "efectos ->", destino.name)
