# Technical Design: Base de datos para acceso al sistema

## Resumen tecnico

Se agregara al schema de Prisma la estructura necesaria para soportar usuarios, roles y perfiles escolares. Esta fase prepara la base de datos para la autenticacion, pero no implementa todavia login, JWT ni proteccion de rutas.

## Componentes afectados

- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/`
- `backend/prisma/seed.ts`
- `backend/test/access-system-schema.spec.ts`
- OpenSpec
- `README.md`

## Modelos propuestos

### User

Representa una cuenta de acceso al sistema.

Campos principales:

- `id`
- `email`
- `passwordHash`
- `status`
- `createdAt`
- `updatedAt`

### Role

Representa un rol del sistema.

Roles base:

- ADMIN
- TEACHER
- STUDENT
- GUARDIAN

### UserRole

Tabla intermedia para relacion muchos a muchos entre usuarios y roles.

### TeacherProfile

Perfil academico asociado a un usuario profesor.

### StudentProfile

Perfil academico asociado a un usuario estudiante.

### GuardianProfile

Perfil asociado a un acudiente.

## Decisiones tecnicas

- Usar `passwordHash` y no `password`.
- Permitir multiples roles por usuario.
- Separar la cuenta de acceso del perfil academico.
- Usar enums para estados controlados.
- Crear seed idempotente con `upsert` para roles base.
- No implementar logica de autenticacion en esta HU.
- No crear endpoints en esta HU.

## Reglas de seguridad

- Nunca almacenar contrasenas planas.
- No exponer `passwordHash` en respuestas futuras.
- No implementar login hasta la siguiente HU.
- No crear tokens en esta fase.

## Migracion

Se debe crear una migracion Prisma con nombre:

```txt
access_system_database
```
