# Proposal: Modelo de base de datos para acceso al sistema

## Problema

El sistema escolar ya cuenta con una base tecnica inicial, pero todavia no tiene una estructura de base de datos que permita manejar usuarios, roles y perfiles de acceso.

Antes de implementar login, JWT, guards y pantallas de autenticacion, se requiere definir correctamente el modelo de datos que soportara el acceso al sistema.

## Objetivo

Crear la estructura de base de datos necesaria para soportar usuarios, roles y perfiles escolares, dejando preparado el sistema para la implementacion posterior del backend y frontend de autenticacion.

## Alcance incluido

- Crear modelo `User`.
- Crear modelo `Role`.
- Crear modelo intermedio `UserRole`.
- Crear enum de estado de usuario.
- Crear enum de roles base.
- Crear modelo `TeacherProfile`.
- Crear modelo `StudentProfile`.
- Crear modelo `GuardianProfile`.
- Crear migracion Prisma.
- Crear seed inicial de roles base.
- Crear pruebas o validaciones de estructura.
- Actualizar documentacion tecnica si aplica.

## Fuera de alcance

- No se implementara login.
- No se implementara JWT.
- No se implementaran guards.
- No se implementaran endpoints de autenticacion.
- No se implementara pantalla de login.
- No se implementara recuperacion de contrasena.
- No se implementara autorizacion por permisos.
- No se implementara gestion visual de usuarios.

## Roles base

- ADMIN
- TEACHER
- STUDENT
- GUARDIAN

## Riesgos

- Disenar una relacion demasiado rigida entre usuario y perfil.
- Duplicar informacion entre usuarios y perfiles.
- Crear logica de autenticacion antes de cerrar correctamente el modelo de datos.
- No dejar preparado el modelo para multiples roles por usuario.

## Plan de rollback

- Revertir migracion Prisma.
- Eliminar modelos agregados al schema.
- Eliminar seed de roles si fue creado.
- Revertir cambios de OpenSpec y documentacion.
