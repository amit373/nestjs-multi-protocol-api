import { Module } from '@nestjs/common';
import { StudentModule } from './student.module';
import { CourseModule } from './course.module';
import { StudentResolver } from '../graphql/student.resolver';
import { CourseResolver } from '../graphql/course.resolver';

@Module({
  imports: [StudentModule, CourseModule],
  providers: [StudentResolver, CourseResolver],
})
export class GraphqlModule {}
