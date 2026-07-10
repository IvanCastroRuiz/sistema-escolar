# Tasks: Inicializacion base del sistema escolar con TDD

## Regla obligatoria de trabajo

Este cambio debe implementarse usando Test-Driven Development.

El flujo obligatorio sera:

1. Red: crear primero una prueba que falle.
2. Green: implementar el codigo minimo para que la prueba pase.
3. Refactor: mejorar el codigo sin romper pruebas.
4. Verificar: ejecutar pruebas, lint y build.
5. Documentar: actualizar OpenSpec y README si aplica.

No se debe implementar funcionalidad sin antes crear o actualizar una prueba que valide el comportamiento esperado.

## 1. Preparacion del repositorio

- [x] Crear carpeta raiz `sistema-escolar`.
- [x] Inicializar repositorio Git.
- [x] Crear archivo `.gitignore`.
- [x] Crear archivo `README.md`.
- [x] Crear estructura base de carpetas.

## 2. Inicializar OpenSpec

- [ ] Instalar OpenSpec si no existe.
- [ ] Ejecutar inicializacion de OpenSpec.
- [x] Crear change `initialize-school-system-base`.
- [x] Crear `proposal.md`.
- [x] Crear `design.md`.
- [x] Crear `tasks.md`.
- [x] Crear delta spec en `specs/school-system/spec.md`.

## 3. Preparar estrategia TDD

- [x] Revisar los escenarios definidos en `spec.md`.
- [x] Convertir cada escenario en una prueba verificable.
- [x] Definir pruebas minimas para backend.
- [x] Definir pruebas minimas para frontend.
- [x] Definir pruebas minimas para configuracion de proyecto.
- [x] Confirmar que las pruebas fallen antes de implementar cuando aplique.

## 4. Crear backend NestJS usando TDD

### 4.1 Pruebas backend primero

- [x] Crear prueba para validar que el modulo `HealthModule` existe.
- [x] Crear prueba para validar que `GET /health` responde `status: ok`.
- [x] Crear prueba para validar que la respuesta contiene `service: school-system-backend`.
- [x] Crear prueba para validar que la respuesta contiene informacion del stack:
  - [x] NestJS
  - [x] PostgreSQL
  - [x] Prisma
- [x] Ejecutar pruebas y confirmar fallo inicial si el endpoint aun no existe.

### 4.2 Implementacion backend

- [x] Crear carpeta `backend`.
- [x] Inicializar proyecto NestJS.
- [x] Configurar Node.js 24.
- [x] Crear modulo `health`.
- [x] Crear controlador `health`.
- [x] Implementar endpoint `GET /health`.
- [x] Ejecutar pruebas hasta que pasen.

### 4.3 Refactor backend

- [x] Revisar nombres de modulos.
- [x] Revisar respuesta del endpoint.
- [x] Eliminar codigo innecesario.
- [x] Confirmar que las pruebas siguen pasando.

## 5. Crear estructura de dominios backend usando TDD

### 5.1 Pruebas de estructura

- [x] Crear pruebas o validaciones para confirmar existencia de modulos:
  - [x] students
  - [x] teachers
  - [x] guardians
  - [x] courses
  - [x] enrollments
  - [x] payments
  - [x] grades
  - [x] attendance
  - [x] reports

### 5.2 Implementacion de modulos base

- [x] Crear modulo `students`.
- [x] Crear modulo `teachers`.
- [x] Crear modulo `guardians`.
- [x] Crear modulo `courses`.
- [x] Crear modulo `enrollments`.
- [x] Crear modulo `payments`.
- [x] Crear modulo `grades`.
- [x] Crear modulo `attendance`.
- [x] Crear modulo `reports`.
- [x] Confirmar que los modulos compilan correctamente.

## 6. Configurar PostgreSQL y Prisma usando TDD

### 6.1 Pruebas o validaciones de configuracion

- [x] Crear validacion para confirmar existencia de `prisma/schema.prisma`.
- [x] Crear validacion para confirmar datasource PostgreSQL.
- [x] Crear validacion para confirmar existencia de `DATABASE_URL` en `.env.example`.
- [x] Crear validacion para confirmar modelo minimo `SystemConfig`.
- [x] Crear validacion para confirmar que Prisma Client se genera correctamente.

### 6.2 Implementacion Prisma

- [x] Instalar Prisma.
- [x] Instalar Prisma Client.
- [x] Inicializar Prisma.
- [x] Configurar datasource PostgreSQL.
- [x] Crear `.env.example` con `DATABASE_URL`.
- [x] Crear modelo minimo `SystemConfig`.
- [x] Crear primera migracion.
- [x] Ejecutar `prisma generate`.
- [x] Validar conexion con PostgreSQL.

## 7. Crear frontend Next.js usando TDD

### 7.1 Pruebas frontend primero

- [x] Configurar testing para frontend.
- [x] Crear prueba para validar que la pantalla principal renderiza el texto `Proyecto inicializado correctamente`.
- [x] Crear prueba para validar que se muestra `Sistema Escolar`.
- [x] Crear prueba para validar que se muestra `NestJS`.
- [x] Crear prueba para validar que se muestra `Next.js`.
- [x] Crear prueba para validar que se muestra `PostgreSQL`.
- [x] Crear prueba para validar que se muestra `Prisma`.
- [x] Ejecutar pruebas y confirmar fallo inicial si la pantalla aun no existe.

### 7.2 Implementacion frontend

- [x] Crear carpeta `frontend`.
- [x] Inicializar proyecto Next.js.
- [x] Configurar TypeScript.
- [x] Configurar variable `NEXT_PUBLIC_API_URL`.
- [x] Crear pantalla principal en `app/page.tsx`.
- [x] Mostrar estado inicial del sistema.
- [x] Ejecutar pruebas hasta que pasen.

### 7.3 Refactor frontend

- [x] Mejorar estructura visual sin romper pruebas.
- [x] Revisar semantica HTML.
- [x] Confirmar responsive basico.
- [x] Confirmar que las pruebas siguen pasando.

## 8. Docker y entorno local

### 8.1 Validaciones

- [x] Validar existencia de `docker-compose.yml`.
- [x] Validar servicio `postgres`.
- [x] Validar puerto `5432`.
- [x] Validar usuario, contrasena y base de datos de desarrollo.

### 8.2 Implementacion

- [x] Crear `docker-compose.yml` con PostgreSQL.
- [x] Levantar PostgreSQL con `docker compose up -d`.
- [x] Validar conexion desde Prisma.
- [x] Documentar comandos de ejecucion.

## 9. Validacion integral

- [x] Ejecutar pruebas backend.
- [x] Ejecutar pruebas frontend.
- [x] Ejecutar lint backend.
- [x] Ejecutar lint frontend.
- [x] Ejecutar build backend.
- [x] Ejecutar build frontend.
- [x] Probar endpoint `/health`.
- [x] Probar pantalla inicial.
- [x] Confirmar que PostgreSQL levanta correctamente.
- [x] Confirmar que Prisma genera cliente correctamente.
- [x] Confirmar que autenticacion no fue implementada en esta fase.

## 10. Cierre de la fase

- [x] Actualizar README.
- [x] Confirmar cumplimiento de criterios de aceptacion.
- [x] Confirmar cumplimiento de escenarios OpenSpec.
- [x] Confirmar cumplimiento de pruebas TDD.
- [ ] Preparar commit.
- [x] Documentar siguiente fase: autenticacion.

## Resultado de cierre

- Estado de la HU: PASS.
- PostgreSQL: PASS. `docker compose up -d` ejecuto correctamente y dejo `school-system-postgres` en estado `Running`.
- Prisma: PASS. `npx prisma generate` genero Prisma Client correctamente. `npx prisma migrate dev` ejecuto correctamente y reporto schema sincronizado.
- Backend test/lint/build: PASS. `npm run test`, `npm run lint` y `npm run build` ejecutaron correctamente.
- Frontend test/lint/build: PASS. `npm run test`, `npm run lint` y `npm run build` ejecutaron correctamente.
- Autenticacion NO fue implementada. No login, no JWT, no guards, no roles, no permisos, no sesiones.

Nota: `openspec validate initialize-school-system-base` devuelve `Unknown item 'initialize-school-system-base'` porque el cambio ya fue archivado como `2026-07-10-initialize-school-system-base`. La spec base `school-system` ya fue validada despues del archive.
