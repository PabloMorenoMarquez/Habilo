# Plan: que Habilo salga cuando una familia de Talavera busca profesor (20/12/2026)

Estado: **aprobado el 20/12**. Todas las tareas hechas; textos aprobados el 20/12. Revisar resultados el 17/01 y el 14/02. Nivel: Normal. Solo frontend: sin migraciones y sin tocar el backend.

## Por qué

Search Console, 22/11 a 20/12: 29 clics y unas 1.200 apariciones. El 90 % de las apariciones son de tres artículos que se buscan en toda España. La portada y `/home` suman 57. No se ve ninguna búsqueda del tipo «clases particulares Talavera» (Google oculta las minoritarias).

Objetivo: páginas que respondan a quien busca profesor en Talavera. Fuera de este plan: más artículos, Facebook, shorts, anuncios de pago y cambios en el alta de profesores.

## Lo que cambia respecto a la idea inicial

La idea era una página por materia. Con los 12 anuncios de hoy no se sostiene:

- El campo `materias` del anuncio está vacío en los 12. Las materias están en el perfil del profesor, escritas a mano («eso», «E.S.O», «secundaria», «Todas las materias»).
- Solo inglés y matemáticas llegan a dos profesores. Francés, guitarra y programación tienen uno.
- Por nivel hay más: casi todos dan Primaria y ESO.

| Página | Profesores hoy (recuento manual) |
| --- | --- |
| `/clases-particulares-talavera/primaria-eso` | 6 |
| `/clases-particulares-talavera/bachillerato` | 5 |
| `/clases-particulares-talavera/ingles` | 4 |
| `/clases-particulares-talavera/matematicas` | 2 (uno de ellos, porque da todas las asignaturas) |

Primaria y ESO van juntas: las dan casi los mismos profesores y dos páginas casi iguales perjudican en Google.

## Alternativas

| Opción | A favor | En contra |
| --- | --- | --- |
| **A. Cuatro páginas fijas con profesores automáticos (elegida)** | Texto propio en cada una; los anuncios se actualizan solos | Hay que interpretar lo que cada profesor escribió a mano |
| B. Una página por cada materia escrita | Más páginas | Casi todas con un profesor: contenido pobre |
| C. Pedir materia y nivel con casillas al publicar | Datos limpios | Toca backend y alta, y hay que esperar a que 11 profesores editen su anuncio. Para más adelante |

## Tarea 1. Título del artículo de la recuperación

- `lib/blog.ts`: campo opcional `tituloSeo` en la cabecera del artículo. Se usa en el título de Google y al compartir; el titular de la página no cambia.
- Artículo `preparar-recuperacion-primera-evaluacion`:
  - Título: «Recuperar la 1.ª evaluación: plan de 3 semanas | Habilo» (55 caracteres; el actual tiene 72 y se corta).
  - Descripción: «Qué preguntar al profesor, cómo aprovechar el examen suspendido y un calendario de tres semanas para llegar preparado a la recuperación de enero.» (145; la actual tiene 183).
- Verificar: test en `e2e/blog.spec.ts` (título nuevo en este artículo, titular intacto, los demás artículos igual).

Aviso: 103 apariciones sin clics es poca muestra. Con el 1,7 % del artículo de suspensos saldrían 1 o 2 clics. Se hace porque es barato y el título se corta, no porque esté demostrado que falla.

## Tarea 2. `/home`

- Título: «Busca profesor particular en Talavera y compara precios | Habilo», distinto del de la portada.
- Encabezado: «Profesores particulares en Talavera de la Reina». Hoy: «¿Qué servicio necesitas hoy?».
- Subtítulo: «Compara precios y escribe directamente al profesor».
- Texto del buscador: «Busca una clase: inglés, primaria…» (la primera versión se cortaba a 375 px). Hoy pone «fontanería».
- `app/home/layout.tsx`: quitar «fontaneros, electricistas…», que aún se usa al compartir el enlace.
- No se tocan filtros, categorías ni búsqueda.
- Verificar: actualizar `e2e/home_ssr.spec.ts` (busca el texto antiguo del buscador) y añadir test de título, encabezado y datos para compartir. Revisión en navegador a 375 px y en escritorio.

## Tarea 3. Reglas para asignar profesores a cada página

`lib/temas.ts`, función pura que recibe anuncios y perfiles y devuelve los de cada tema:

- Manda el perfil (`materias`, `niveles`). Solo si está vacío se lee el título y la descripción del anuncio. Motivo: una profesora escribe que está «en primero de bachillerato» y por texto saldría como profesora de Bachillerato.
- Sin distinguir tildes ni mayúsculas. «E.S.O» y «secundaria» cuentan como ESO. «Todos los niveles» y «todas las asignaturas» cuentan para Primaria, ESO, Bachillerato, inglés y matemáticas según los niveles que dé.
- Solo perfiles públicos: quien lo tiene privado no ha autorizado salir en buscadores.
- Un anuncio por profesor en cada página.
- Ciudad conocida fuera de Talavera: solo si el anuncio está marcado «online», y en un grupo aparte («Clases online»). Sin ciudad: aparece, sin decir que es de Talavera.
- Verificar: tests sin navegador, como `e2e/valoracion_formato.spec.ts`, con un caso por regla.

## Tarea 4. Las cuatro páginas

- `app/clases-particulares-talavera/[tema]/page.tsx`, generada en el servidor y renovada cada 5 minutos. Otro tema: 404.
- Contenido: encabezado («Clases de inglés en Talavera de la Reina»), número de profesores y precio desde, tarjetas (`ServiceCard`), de 150 a 250 palabras propias por página, enlaces a las otras tres y al artículo de precios, y botón a `/home`.
- Los textos no inventan nada: ni demanda, ni resultados, ni número de familias. Te los enseño antes de publicar.
- Con menos de 2 profesores la página sigue abierta, pero con `noindex`, fuera del sitemap y sin enlaces. Cuando vuelva a haber 2, entra sola.
- Si la API falla, error temporal y no una página vacía que Google pueda guardar.
- Datos: `/servicio/` más `/proveedor/{id}` por profesor, con caché de 5 minutos. Son unas 12 peticiones; si se pasa de 40 profesores, conviene que el backend lo devuelva junto.
- Verificar: tests de las cuatro páginas, del 404, del caso con menos de 2 y del fallo de la API. Revisión en navegador con los datos reales de la API pública (solo lectura), a 375 px y en escritorio, comparando el recuento con la tabla de arriba.

## Tarea 5. Enlaces internos y sitemap

- Portada: bloque «Clases por nivel y materia» con enlaces a las páginas activas. También en el pie de `/home`.
- `app/sitemap.ts`: añadir las páginas activas.
- Verificar: test de que el sitemap y la portada llevan las activas y no las demás. `npm run build` y `npx tsc --noEmit`. `npm run lint` no sirve: el proyecto no tiene configuración de ESLint 9.

## Orden y despliegue

1. Tareas 1 y 2 juntas: son rápidas y el artículo sirve sobre todo hasta enero.
2. Tareas 3, 4 y 5 juntas.

Se trabaja en `dev`. Cada commit y cada subida a `main` necesita tu OK. Tras publicar las páginas, tú pides la indexación de las cuatro en Search Console.

## Cómo sabremos si funciona

- A las 4 semanas de publicar: las cuatro páginas indexadas y apariciones en búsquedas con «Talavera» o «clases». Comparar con las 57 de hoy entre portada y `/home`.
- A las 8 semanas: clics a estas páginas y contactos en `leads`.
- Si a las 8 semanas apenas hay apariciones, es que casi nadie lo busca o que la web no tiene fuerza para salir. Se para y no se crean más páginas.

## Riesgos

- Puede que en Talavera se busque poco. No tenemos el dato.
- `habilo.es` es una web nueva: la primera página de Google puede tardar meses o no llegar.
- Con pocos profesores, las cuatro páginas comparten varios. El texto propio lo compensa solo en parte.
