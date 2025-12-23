import {
  Resolver,
  Query,
  Mutation,
  Args,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { CourseService } from '../services/course.service';
import { Course } from '../entities/course.entity';
import { CreateCourseInput } from './course.input';
import { Student } from '../entities/student.entity';

@Resolver(() => Course)
export class CourseResolver {
  constructor(private readonly courseService: CourseService) {}

  @Query(() => [Course], { name: 'courses' })
  async getAllCourses(): Promise<Course[]> {
    return await this.courseService.findAll();
  }

  @Query(() => Course, { name: 'course' })
  async getCourseById(@Args('id') id: string): Promise<Course> {
    return await this.courseService.findOne(id);
  }

  @Mutation(() => Course)
  async createCourse(@Args('input') input: CreateCourseInput): Promise<Course> {
    return await this.courseService.create(input);
  }

  @Mutation(() => Course)
  async updateCourse(
    @Args('id') id: string,
    @Args('input') input: CreateCourseInput,
  ): Promise<Course> {
    return await this.courseService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteCourse(@Args('id') id: string): Promise<boolean> {
    await this.courseService.remove(id);
    return true;
  }

  @ResolveField(() => [Student])
  async students(@Parent() course: Course): Promise<Student[]> {
    // In a real application, you would fetch students from the database
    // For now, we're just returning the students that are already loaded
    return await Promise.resolve(course.students || []);
  }
}
