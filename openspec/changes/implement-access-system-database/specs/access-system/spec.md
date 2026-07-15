# Delta Spec: Access System Database

## ADDED Requirements

### Requirement: Modelo de usuarios

El sistema SHALL contar con un modelo de usuarios para soportar el acceso futuro al sistema escolar.

#### Scenario: Usuario con correo unico

- GIVEN que el sistema requiere autenticacion en una fase posterior
- WHEN se define el modelo de usuarios
- THEN cada usuario debe tener un correo unico
- AND debe tener un campo `passwordHash`
- AND debe tener un estado de usuario
- AND debe tener campos de auditoria

#### Scenario: Estado del usuario

- GIVEN que un usuario puede tener diferentes estados operativos
- WHEN se crea el modelo de usuarios
- THEN el estado debe permitir los valores `ACTIVE`, `INACTIVE` y `BLOCKED`

### Requirement: Modelo de roles

El sistema SHALL contar con roles base para diferenciar el acceso de administradores, profesores, estudiantes y acudientes.

#### Scenario: Roles base del sistema

- GIVEN que el sistema escolar tendra diferentes tipos de usuarios
- WHEN se inicializa el modelo de roles
- THEN deben existir los roles `ADMIN`, `TEACHER`, `STUDENT` y `GUARDIAN`

#### Scenario: Usuario con multiples roles

- GIVEN que un usuario puede cumplir mas de una funcion
- WHEN se modela la relacion entre usuarios y roles
- THEN debe existir una tabla intermedia entre usuarios y roles
- AND debe permitir asignar mas de un rol a un usuario

### Requirement: Perfiles escolares asociados a usuarios

El sistema SHALL permitir asociar usuarios con perfiles escolares segun su tipo de acceso.

#### Scenario: Usuario profesor

- GIVEN que un profesor necesita acceder al sistema
- WHEN se crea su usuario
- THEN debe poder asociarse con un perfil de profesor

#### Scenario: Usuario estudiante

- GIVEN que un estudiante necesita consultar notas y boletines
- WHEN se crea su usuario
- THEN debe poder asociarse con un perfil de estudiante

#### Scenario: Usuario acudiente

- GIVEN que un acudiente necesita consultar informacion de estudiantes asociados
- WHEN se crea su usuario
- THEN debe poder asociarse con un perfil de acudiente

### Requirement: Autenticacion fuera de alcance

El sistema SHALL mantener la logica de autenticacion fuera de esta HU.

#### Scenario: No implementar login todavia

- GIVEN que esta HU solo define la base de datos
- WHEN se implementa el cambio
- THEN no debe existir endpoint de login
- AND no debe existir JWT
- AND no deben existir guards
- AND no debe existir pantalla de login
