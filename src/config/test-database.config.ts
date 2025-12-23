import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Student } from '../entities/student.entity';
import { Course } from '../entities/course.entity';

export const testDatabaseConfig = (): TypeOrmModuleOptions => ({
  type: 'sqlite',
  database: ':memory:',
  entities: [Student, Course],
  synchronize: true,
  dropSchema: true,
});
