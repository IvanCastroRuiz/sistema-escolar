# school-system Specification

## Purpose
TBD - created by archiving change initialize-school-system-base. Update Purpose after archive.
## Requirements
### Requirement: Inicialización del proyecto escolar

El sistema SHALL contar con una estructura base para backend, frontend, base de datos y documentación técnica inicial.

#### Scenario: Proyecto creado correctamente

- GIVEN que no existe ningún desarrollo previo
- WHEN se inicializa el proyecto escolar
- THEN debe crearse una estructura con carpetas separadas para backend y frontend
- AND debe incluirse una carpeta OpenSpec para documentar cambios del sistema
- AND debe existir documentación inicial para ejecutar el proyecto localmente

#### Scenario: Backend inicializado

- GIVEN que el proyecto escolar fue creado
- WHEN se revisa la carpeta backend
- THEN debe existir una aplicación NestJS inicial
- AND debe existir un endpoint `/health`
- AND debe estar preparada la conexión a PostgreSQL mediante Prisma ORM

#### Scenario: Frontend inicializado

- GIVEN que el proyecto escolar fue creado
- WHEN se revisa la carpeta frontend
- THEN debe existir una aplicación Next.js inicial
- AND debe existir una pantalla principal
- AND la pantalla debe mostrar que el sistema escolar fue inicializado correctamente

#### Scenario: Base de datos preparada

- GIVEN que el proyecto requiere persistencia de datos
- WHEN se configura la base de datos
- THEN debe usarse PostgreSQL
- AND debe existir configuración inicial de Prisma ORM
- AND debe existir un archivo `.env.example` con la variable `DATABASE_URL`

#### Scenario: Dominios escolares preparados

- GIVEN que el sistema escolar manejará procesos académicos y administrativos
- WHEN se crea la estructura inicial del backend
- THEN deben dejarse preparados los dominios de estudiantes, profesores, acudientes, cursos, matrículas, pagos, notas, asistencias y boletines

#### Scenario: Autenticación excluida de la fase inicial

- GIVEN que la autenticación será desarrollada en una fase posterior
- WHEN se implementa la base inicial del proyecto
- THEN no debe crearse login
- AND no debe implementarse JWT
- AND no deben implementarse roles ni permisos
- AND la autenticación debe quedar documentada como siguiente fase

