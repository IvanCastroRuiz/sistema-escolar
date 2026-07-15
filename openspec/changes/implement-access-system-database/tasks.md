# Tasks: Modelo de base de datos para acceso al sistema

## Regla de trabajo

Este cambio se implementa con OpenSpec + TDD/validaciones de schema.

Estado HU: PASS
Estado OpenSpec: PASS
Estado Implementacion: PASS
Estado Validaciones: PASS
Estado TDD: Aplicado parcialmente debido a que el worktree ya contenia parte de la implementacion y no fue posible demostrar el ciclo RED/GREEN desde un estado limpio.

## 1. Preparacion de rama

- [x] Cambiar a `master`.
- [x] Actualizar `master` desde origin.
- [x] Usar rama `feat/access-system-database` (ya existia local/remota; `git checkout -b` fallo con `fatal: a branch named 'feat/access-system-database' already exists`).
- [x] Validar `git status`.

## 2. OpenSpec

- [x] Crear change `implement-access-system-database`.
- [x] Crear `proposal.md`.
- [x] Crear `design.md`.
- [x] Crear `tasks.md`.
- [x] Crear `specs/access-system/spec.md`.
- [x] Validar OpenSpec con `openspec validate implement-access-system-database --strict`.

## 3. TDD / validaciones antes del schema

- [x] Crear prueba que valida existencia de modelo `User`.
- [x] Crear prueba que valida existencia de modelo `Role`.
- [x] Crear prueba que valida existencia de modelo `UserRole`.
- [x] Crear prueba que valida existencia de enum `UserStatus`.
- [x] Crear prueba que valida existencia de perfiles escolares.
- [x] Registrar limitacion del ciclo RED/GREEN por worktree con implementacion preexistente.

## 4. Prisma schema

- [x] Agregar enum `UserStatus`.
- [x] Agregar enum `RoleCode`.
- [x] Agregar modelo `User`.
- [x] Agregar modelo `Role`.
- [x] Agregar modelo `UserRole`.
- [x] Agregar modelo `TeacherProfile`.
- [x] Agregar modelo `StudentProfile`.
- [x] Agregar modelo `GuardianProfile`.
- [x] Validar formato de Prisma.

## 5. Migracion

- [x] Ejecutar `npx prisma format` usando `C:\nvm4w\nodejs\npx.cmd prisma format`.
- [x] Ejecutar `npx prisma validate` usando `C:\nvm4w\nodejs\npx.cmd prisma validate`.
- [x] Crear migracion `access_system_database` en `backend/prisma/migrations/20260714214243_access_system_database/`.
- [x] Ejecutar `npx prisma generate` usando `C:\nvm4w\nodejs\npx.cmd prisma generate`.
- [x] Validar que la migracion fue creada correctamente.

## 6. Seed de roles base

- [x] Revisar si existe seed.
- [x] Crear seed idempotente.
- [x] Insertar roles base:
  - [x] ADMIN
  - [x] TEACHER
  - [x] STUDENT
  - [x] GUARDIAN
- [x] Ejecutar seed con `C:\nvm4w\nodejs\npx.cmd prisma db seed`.
- [x] Validar ejecucion de seed.

## 7. Validaciones finales

- [x] Ejecutar tests backend: `npm.cmd test`.
- [x] Ejecutar lint backend: `npm.cmd run lint`.
- [x] Ejecutar build backend: `npm.cmd run build`.
- [x] Confirmar que no se implemento login.
- [x] Confirmar que no se implemento JWT.
- [x] Confirmar que no se implementaron guards.
- [x] Confirmar que no se creo pantalla de login.

## 8. Cierre

- [x] Actualizar README.
- [x] Actualizar tasks.md con resultado real.
- [x] Preparar resumen para PR.
- [x] Preparar commit sugerido.
