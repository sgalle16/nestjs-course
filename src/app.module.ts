import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { ProjectsModule } from './projects/projects.module';
import { HelloController } from './hello/hello.controller';
import { UsersModule } from './users/users.module';
import { AuthService } from './auth/auth.service';
import { PaymentsModule } from './payments/payments.module';
@Module({
  imports: [TasksModule, ProjectsModule, UsersModule, PaymentsModule],
  controllers: [HelloController],
  providers: [AuthService],
})
export class AppModule {}
