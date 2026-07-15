Actúa como desarrollador senior fullstack especializado en OpenSpec, TDD, NestJS, Prisma, PostgreSQL y arquitectura limpia.

Vamos a iniciar la Fase 2 del sistema escolar: Acceso al sistema.

La Parte 1 `initialize-school-system-base` ya fue cerrada y archivada correctamente. Ahora iniciaremos una nueva HU independiente enfocada SOLO en base de datos.

Nombre del cambio OpenSpec:
implement-access-system-database

Rama de trabajo:
feat/access-system-database

IMPORTANTE:
Debes partir desde `master`.

Ejecuta o indica estos comandos iniciales:

git checkout master
git pull origin master
git checkout -b feat/access-system-database
git status

Objetivo de esta HU:
Crear la estructura de base de datos necesaria para soportar usuarios, roles y perfiles escolares, preparando el sistema para implementar posteriormente login, JWT y protección de rutas.

Stack actual:
- Node.js 24
- NestJS Backend
- Next.js Frontend
- PostgreSQL
- Prisma ORM
- OpenSpec
- TDD obligatorio

Alcance incluido:
- Crear modelos Prisma para usuarios.
- Crear modelos Prisma para roles.
- Crear tabla intermedia UserRole.
- Crear enum UserStatus.
- Crear enum RoleCode.
- Crear perfiles TeacherProfile, StudentProfile y GuardianProfile.
- Crear migración Prisma.
- Crear seed inicial de roles base si aplica.
- Crear pruebas o validaciones para confirmar la existencia del modelo.
- Actualizar OpenSpec.
- Actualizar README si aplica.

Fuera de alcance:
- No implementar login.
- No implementar AuthModule.
- No implementar AuthController.
- No implementar AuthService.
- No implementar JWT.
- No implementar guards.
- No implementar Passport.
- No implementar pantalla de login.
- No implementar middleware frontend.
- No implementar protección de rutas.

Historias y criterios:
Como administrador del sistema escolar,
quiero que la base de datos tenga la estructura necesaria para usuarios, roles y perfiles escolares,
para poder implementar posteriormente el inicio de sesión y el control de acceso por tipo de usuario.

Criterios de aceptación:
- Debe existir modelo User.
- User debe tener email único.
- User debe tener passwordHash.
- User debe tener status: ACTIVE, INACTIVE, BLOCKED.
- Debe existir modelo Role.
- Debe existir enum RoleCode con ADMIN, TEACHER, STUDENT y GUARDIAN.
- Debe existir modelo UserRole para relación muchos a muchos.
- Debe existir TeacherProfile asociado a User.
- Debe existir StudentProfile asociado a User.
- Debe existir GuardianProfile asociado a User.
- Debe existir migración Prisma.
- Debe poder ejecutarse prisma validate.
- Debe poder ejecutarse prisma generate.
- Deben existir pruebas o validaciones de schema.
- No debe existir login ni JWT en esta HU.

OpenSpec:
Crear la estructura:

openspec/changes/implement-access-system-database/
├── proposal.md
├── design.md
├── tasks.md
└── specs/
    └── access-system/
        └── spec.md

TDD:
Antes de modificar el schema final:
1. Crear prueba o validación que revise el schema.
2. Confirmar que inicialmente falla si los modelos no existen.
3. Implementar modelos Prisma.
4. Ejecutar pruebas hasta que pasen.
5. Ejecutar prisma format.
6. Ejecutar prisma validate.
7. Crear migración:
   npx prisma migrate dev --name access_system_database
8. Ejecutar:
   npx prisma generate

Modelos esperados:
- User
- Role
- UserRole
- TeacherProfile
- StudentProfile
- GuardianProfile

Enums esperados:
- UserStatus
- RoleCode

Roles base:
- ADMIN
- TEACHER
- STUDENT
- GUARDIAN

Validaciones finales:
- npm run test
- npm run lint
- npm run build
- npx prisma format
- npx prisma validate
- npx prisma generate
- npx prisma migrate dev --name access_system_database
- npx prisma db seed, si se crea seed

Entrega final:
1. Estado de la HU: PASS o FAIL parcial.
2. Rama creada.
3. Archivos creados/modificados.
4. Modelos agregados.
5. Migración creada.
6. Seed creado o no creado, explicando por qué.
7. Pruebas creadas.
8. Resultado real de pruebas.
9. Resultado real de prisma validate/generate/migrate.
10. Confirmación explícita de que NO se implementó login, JWT, guards ni pantalla de login.
11. Comandos sugeridos para commit.

No inventes resultados.
Si algo falla, reporta el error exacto y deja la HU como FAIL parcial.