import { readFileSync } from 'fs';
import { join } from 'path';

describe('Access System Prisma Schema', () => {
  let schema: string;

  const blockFor = (type: 'model' | 'enum', name: string) => {
    const match = schema.match(
      new RegExp(`${type} ${name} \\{([\\s\\S]*?)\\n\\}`, 'm'),
    );

    expect(match).not.toBeNull();

    return match?.[1] ?? '';
  };

  beforeAll(() => {
    schema = readFileSync(
      join(process.cwd(), 'prisma', 'schema.prisma'),
      'utf8',
    );
  });

  it('debe definir el modelo User', () => {
    const user = blockFor('model', 'User');

    expect(user).toContain('email        String     @unique');
    expect(user).toContain('passwordHash String');
    expect(user).toContain('status       UserStatus @default(ACTIVE)');
    expect(user).toContain('roles UserRole[]');
    expect(user).toContain('teacherProfile  TeacherProfile?');
    expect(user).toContain('studentProfile  StudentProfile?');
    expect(user).toContain('guardianProfile GuardianProfile?');
  });

  it('debe definir el enum UserStatus', () => {
    const userStatus = blockFor('enum', 'UserStatus');

    expect(userStatus).toContain('ACTIVE');
    expect(userStatus).toContain('INACTIVE');
    expect(userStatus).toContain('BLOCKED');
  });

  it('debe definir el modelo Role y RoleCode', () => {
    const roleCode = blockFor('enum', 'RoleCode');
    const role = blockFor('model', 'Role');

    expect(roleCode).toContain('ADMIN');
    expect(roleCode).toContain('TEACHER');
    expect(roleCode).toContain('STUDENT');
    expect(roleCode).toContain('GUARDIAN');
    expect(role).toContain('code        RoleCode @unique');
    expect(role).toContain('users UserRole[]');
  });

  it('debe definir relacion muchos a muchos entre User y Role', () => {
    const userRole = blockFor('model', 'UserRole');

    expect(userRole).toContain('userId Int');
    expect(userRole).toContain('roleId Int');
    expect(userRole).toContain(
      'user User @relation(fields: [userId], references: [id], onDelete: Cascade)',
    );
    expect(userRole).toContain(
      'role Role @relation(fields: [roleId], references: [id], onDelete: Cascade)',
    );
    expect(userRole).toContain('@@unique([userId, roleId])');
  });

  it('debe definir perfiles escolares asociados a usuario', () => {
    for (const profile of [
      'TeacherProfile',
      'StudentProfile',
      'GuardianProfile',
    ]) {
      const profileBlock = blockFor('model', profile);

      expect(profileBlock).toContain('userId Int  @unique');
      expect(profileBlock).toContain(
        'user   User @relation(fields: [userId], references: [id], onDelete: Cascade)',
      );
      expect(profileBlock).toContain('firstName');
      expect(profileBlock).toContain('lastName');
    }
  });
});
