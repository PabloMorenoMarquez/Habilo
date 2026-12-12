# Plan: mejoras pedidas por un usuario (12/12/2026)

Estado: **aprobado e implementado en local el 12/12**; falta aplicar la migración, desplegar y comprobar los envíos en Resend. Nivel: Normal.

## Qué pide y qué hay hoy
| Petición | Hoy en el código | Propuesta |
| --- | --- | --- |
| Que el profesor vea sus opiniones | El panel solo enseña la media y el número, y salen de `perfiles_proveedor`. Las opiniones de alumnos solo se leen en la ficha pública | Hacer (tarea 1) |
| Opción «en remoto» con filtro | No existe. Publicar exige una ubicación | Hacer (tarea 2) |
| Avisos de mensajes por correo | Ya se envía uno por cada mensaje (`mensaje_service.py:70`). Sin comprobar si llegan | Comprobar y corregir (tarea 3) |
| Responder a las opiniones | No existe | Aplazar: solo hay 1 opinión publicada y cada respuesta habría que moderarla |

Añadido nuestro: «¿Cómo nos has conocido?» en el formulario de contacto (tarea 4), para saber qué canal trae familias. PostHog solo ve a quien acepta cookies.

## Tarea 1. Opiniones en el panel
- Backend: `GET /proveedores/me/resenas`, con sesión. Reutiliza `_listar_resenas_publicas`. Funciona también con el perfil privado. Nunca devuelve `contacto`.
- Frontend: lista en el panel (nota, texto, firma, fecha), media y número calculados con esa lista, y texto para cuando no hay ninguna.
- Verificar: tests de permisos, de que las pendientes no salen y de que `contacto` no aparece. Revisión en navegador a 375 px y en escritorio.

## Tarea 2. Clases online
- Migración idempotente: `servicios.online boolean not null default false`. Se aplica en Supabase antes de desplegar el backend.
- Backend: campo `online` al crear, editar y buscar; filtro `?online=true`.
- Búsqueda por cercanía: se mantienen los del radio y se añaden los online de fuera, al final, sin distancia y ordenados por fecha. Así no se deduce la ubicación de un perfil privado.
- Frontend: interruptor «También doy clases online» al crear y editar, etiqueta «Online» en tarjeta y ficha, filtro «Online» en la búsqueda. La ubicación sigue siendo obligatoria.
- Los anuncios actuales quedan en «no». Se avisa a los profesores que ya dicen «online» en su descripción para que lo activen ellos.
- Verificar: tests de crear, editar, filtro y perfil privado fuera del radio. Prueba en navegador de publicar y filtrar.

## Tarea 3. Correo de mensajes nuevos
- Comprobar en el panel de Resend si constan envíos «Nuevo mensaje en Habilo» y si se entregan.
- Seguridad: el texto del mensaje entra en el correo sin escapar, así que un usuario puede meter enlaces o HTML en un correo de Habilo. Usar `html.escape`, como ya hace `lead_service.py`.
- Evitar una ráfaga: un correo como máximo cada 15 minutos por conversación y destinatario mientras haya mensajes sin leer.
- Verificar: tests de escape y de límite.

## Tarea 4. «¿Cómo nos has conocido?»
- Migración: `leads.como_conocio text null`. Pregunta opcional: TikTok/Instagram/YouTube, Google, Wallapop, colegio o AMPA, un profesor, otro.
- Verificar: test de que se guarda y de que el contacto funciona sin contestar.

## Orden y despliegue
1. Tarea 3 (escape), 2. Tarea 1, 3. Tarea 2, 4. Tarea 4.
Migraciones: las aplica el usuario en Supabase antes de subir `main`. Cada subida a `main` necesita su OK.

## Cambios respecto al plan
- El límite de correos se aplica mientras haya un mensaje del mismo remitente sin leer de los últimos 15 minutos. Si el otro ya lo leyó, el siguiente mensaje sí avisa.
- Al buscar por ciudad también salen los online de fuera, detrás de los de la ciudad.
- Los anuncios «Destacado» van primero dentro de la zona, pero un online de fuera nunca pasa por delante de los cercanos.
- «Mi perfil» usa también la nota y el número de opiniones reales.
- La política de privacidad menciona «cómo nos has conocido».
