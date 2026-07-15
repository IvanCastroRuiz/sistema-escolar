# Sistema Escolar

Base tecnica inicial de un sistema escolar administrativo para futuras fases de inscripciones, matriculas, pagos, boletines, profesores, notas, asistencias y acceso de estudiantes.

## Stack

- Node.js 24
- Backend NestJS
- Frontend Next.js con App Router
- PostgreSQL
- Prisma ORM
- TypeScript
- OpenSpec

## Estructura

```txt
backend/
frontend/
openspec/
docker-compose.yml
```

## Instalar dependencias

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Levantar PostgreSQL

```bash
docker compose up -d
```

La base configurada es:

- Base de datos: `school_db`
- Usuario: `school_user`
- Password: `school_password`
- Puerto local: `5432`

## Configurar variables

Backend:

```bash
cd backend
cp .env.example .env
```

Frontend:

```bash
cd frontend
cp .env.example .env.local
```

## Ejecutar migraciones y Prisma

```bash
cd backend
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

## Acceso al sistema: base de datos

La fase `implement-access-system-database` agrega solo estructura de base de datos para acceso futuro:

- Modelos Prisma: `User`, `Role`, `UserRole`, `TeacherProfile`, `StudentProfile`, `GuardianProfile`.
- Enums Prisma: `UserStatus` (`ACTIVE`, `INACTIVE`, `BLOCKED`) y `RoleCode` (`ADMIN`, `TEACHER`, `STUDENT`, `GUARDIAN`).
- Seed inicial de roles base con `npx prisma db seed`.

Esta fase no implementa login, JWT, guards, Passport, middleware frontend ni pantalla de login.

## Ejecutar backend

```bash
cd backend
npm run start:dev
```

Backend local: `http://localhost:5555`

Validar salud:

```bash
curl http://localhost:5555/health
```

Respuesta esperada:

```json
{
  "status": "ok",
  "service": "school-system-backend",
  "stack": {
    "backend": "NestJS",
    "database": "PostgreSQL",
    "orm": "Prisma"
  }
}
```

## Ejecutar frontend

```bash
cd frontend
npm run dev
```

Frontend local: `http://localhost:3000`

La pantalla inicial debe mostrar:

- `Sistema Escolar`
- `Proyecto inicializado correctamente`
- `NestJS`
- `Next.js`
- `PostgreSQL`
- `Prisma`
- `Siguiente fase: autenticación`

## Tests

Backend:

```bash
cd backend
npm run test
```

Frontend:

```bash
cd frontend
npm run test
```

## Lint

Backend:

```bash
cd backend
npm run lint
```

Frontend:

```bash
cd frontend
npm run lint
```

## Build

Backend:

```bash
cd backend
npm run build
```

Frontend:

```bash
cd frontend
npm run build
```

## Fuera de alcance de esta fase

Esta fase no implementa autenticacion, login, JWT, guards, roles, permisos ni sesiones.

Siguiente fase sugerida: `implement-authentication-system`.
