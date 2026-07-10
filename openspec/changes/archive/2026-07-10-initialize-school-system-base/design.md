# Technical Design: Inicialización base del sistema escolar

## Resumen técnico

Se creará un proyecto web para gestión escolar usando una arquitectura separada en backend y frontend.

El backend estará construido con NestJS sobre Node.js 24. La persistencia se realizará en PostgreSQL usando Prisma ORM. El frontend estará construido con Next.js usando App Router.

Esta fase solo inicializa la base técnica y la estructura modular. No incluye autenticación ni lógica funcional completa.

## Stack definido

- Runtime: Node.js 24
- Backend: NestJS
- Frontend: Next.js
- Base de datos: PostgreSQL
- ORM: Prisma
- Lenguaje: TypeScript
- Documentación de cambios: OpenSpec

## Estructura del repositorio

```txt
sistema-escolar/
├── backend/
├── frontend/
├── openspec/
├── docker-compose.yml
├── README.md
└── .gitignore