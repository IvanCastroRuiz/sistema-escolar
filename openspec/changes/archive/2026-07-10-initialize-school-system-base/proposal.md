# Proposal: Inicialización base del sistema escolar

## Problema

Actualmente no existe una base técnica ni funcional para el sistema escolar. La institución necesita una plataforma que permita manejar procesos administrativos y académicos como inscripciones, matrículas, pagos, notas, asistencias y boletines.

Antes de implementar funcionalidades específicas, se requiere crear la estructura inicial del proyecto, definir el stack tecnológico, configurar la base de datos y dejar preparados los dominios principales del sistema.

## Objetivo

Crear la base inicial del sistema escolar con backend NestJS, frontend Next.js, PostgreSQL como base de datos y Prisma como ORM, dejando una estructura preparada para implementar módulos administrativos y académicos en fases posteriores.

## Alcance incluido

- Crear estructura base del proyecto.
- Crear backend con NestJS.
- Crear frontend con Next.js.
- Configurar PostgreSQL.
- Configurar Prisma ORM.
- Crear estructura inicial de dominios escolares.
- Crear endpoint de salud `/health`.
- Crear pantalla inicial del frontend.
- Crear archivos `.env.example`.
- Crear documentación inicial del proyecto.
- Crear artefactos OpenSpec del cambio inicial.

## Fuera de alcance

- No se implementará autenticación.
- No se implementarán roles ni permisos.
- No se implementará JWT.
- No se implementarán pantallas completas de administración.
- No se implementará lógica real de pagos.
- No se implementará registro de notas.
- No se implementará generación de boletines.
- No se realizará deploy a producción.

## Dominios iniciales considerados

- Estudiantes.
- Profesores.
- Acudientes.
- Cursos.
- Matrículas.
- Pagos.
- Notas.
- Asistencias.
- Boletines.

## Riesgos

- Crear una estructura demasiado grande sin implementación real.
- Mezclar autenticación en esta fase cuando debe ser parte de una fase posterior.
- No definir bien los dominios iniciales y generar deuda técnica temprana.
- Configurar incorrectamente la conexión a PostgreSQL.

## Plan de rollback

Como esta fase corresponde a la creación inicial del proyecto, el rollback consistiría en revertir el commit inicial o eliminar las carpetas generadas:

- backend/
- frontend/
- openspec/
- docker-compose.yml
- README.md
- archivos de configuración inicial