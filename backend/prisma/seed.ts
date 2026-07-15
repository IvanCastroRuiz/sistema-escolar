import { PrismaClient, RoleCode } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const roles = [
    {
      code: RoleCode.ADMIN,
      name: 'Administrador',
      description: 'Usuario con acceso administrativo al sistema escolar',
    },
    {
      code: RoleCode.TEACHER,
      name: 'Profesor',
      description: 'Usuario profesor con acceso a notas y asistencias',
    },
    {
      code: RoleCode.STUDENT,
      name: 'Estudiante',
      description: 'Usuario estudiante con acceso a consulta de notas y boletines',
    },
    {
      code: RoleCode.GUARDIAN,
      name: 'Acudiente',
      description: 'Usuario acudiente con acceso a informacion de estudiantes asociados',
    },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { code: role.code },
      update: {
        name: role.name,
        description: role.description,
      },
      create: role,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
