import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(__dirname, "..");
const repoRoot = join(root, "..");

describe("backend project structure", () => {
  it("has school domain modules prepared", () => {
    const domains = [
      "students",
      "teachers",
      "guardians",
      "courses",
      "enrollments",
      "payments",
      "grades",
      "attendance",
      "reports"
    ];

    for (const domain of domains) {
      expect(existsSync(join(root, "src", domain, `${domain}.module.ts`))).toBe(true);
    }
  });

  it("has Prisma PostgreSQL configuration and SystemConfig model", () => {
    const schemaPath = join(root, "prisma", "schema.prisma");
    const envExamplePath = join(root, ".env.example");

    expect(existsSync(schemaPath)).toBe(true);
    expect(existsSync(envExamplePath)).toBe(true);

    const schema = readFileSync(schemaPath, "utf8");
    const envExample = readFileSync(envExamplePath, "utf8");

    expect(schema).toContain('provider = "postgresql"');
    expect(schema).toContain("model SystemConfig");
    expect(envExample).toContain("DATABASE_URL=");
  });

  it("has docker compose PostgreSQL development database", () => {
    const compose = readFileSync(join(repoRoot, "docker-compose.yml"), "utf8");

    expect(compose).toContain("postgres:");
    expect(compose).toContain("POSTGRES_DB: school_db");
    expect(compose).toContain("POSTGRES_USER: school_user");
    expect(compose).toContain("POSTGRES_PASSWORD: school_password");
    expect(compose).toContain('"5433:5432"');
  });

  it("does not include authentication implementation in backend source", () => {
    const forbiddenPaths = ["src/auth", "src/login", "src/roles", "src/permissions", "src/guards"];

    for (const path of forbiddenPaths) {
      expect(existsSync(join(root, path))).toBe(false);
    }
  });
});
