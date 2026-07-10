import { Module } from "@nestjs/common";
import { AttendanceModule } from "./attendance/attendance.module";
import { CoursesModule } from "./courses/courses.module";
import { EnrollmentsModule } from "./enrollments/enrollments.module";
import { GradesModule } from "./grades/grades.module";
import { GuardiansModule } from "./guardians/guardians.module";
import { HealthModule } from "./health/health.module";
import { PaymentsModule } from "./payments/payments.module";
import { ReportsModule } from "./reports/reports.module";
import { StudentsModule } from "./students/students.module";
import { TeachersModule } from "./teachers/teachers.module";

@Module({
  imports: [
    HealthModule,
    StudentsModule,
    TeachersModule,
    GuardiansModule,
    CoursesModule,
    EnrollmentsModule,
    PaymentsModule,
    GradesModule,
    AttendanceModule,
    ReportsModule
  ]
})
export class AppModule {}

