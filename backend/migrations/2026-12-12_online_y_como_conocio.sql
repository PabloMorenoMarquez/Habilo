-- Clases online y «¿Cómo nos has conocido?» (plan: docs/plans/2026-12-12-mejoras-feedback-profesores.md).
-- Idempotente. Aplicar ANTES de desplegar el backend: el código nuevo lee estas columnas.

alter table servicios add column if not exists online boolean not null default false;

alter table leads add column if not exists como_conocio text;
