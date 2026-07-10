import { Controller, Get } from "@nestjs/common";

@Controller("health")
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: "ok",
      service: "school-system-backend",
      stack: {
        backend: "NestJS",
        database: "PostgreSQL",
        orm: "Prisma"
      }
    };
  }
}

