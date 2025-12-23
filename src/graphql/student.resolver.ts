import {
  Resolver,
  Query,
  Mutation,
  Args,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { StudentService } from '../services/student.service';
import { Student } from '../entities/student.entity';
import { CreateStudentInput } from './student.input';
import { EnrollStudentInput } from './enroll-student.input';
import { Course } from '../entities/course.entity';

@Resolver(() => Student)
export class StudentResolver {
  constructor(private readonly studentService: StudentService) {}

  @Query(() => [Student], { name: 'students' })
  async getAllStudents(): Promise<Student[]> {
    return await this.studentService.findAll();
  }

  @Query(() => Student, { name: 'student' })
  async getStudentById(@Args('id') id: string): Promise<Student> {
    return await this.studentService.findOne(id);
  }

  @Mutation(() => Student)
  async createStudent(
    @Args('input') input: CreateStudentInput,
  ): Promise<Student> {
    return await this.studentService.create(input);
  }

  @Mutation(() => Student)
  async updateStudent(
    @Args('id') id: string,
    @Args('input') input: CreateStudentInput,
  ): Promise<Student> {
    return await this.studentService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteStudent(@Args('id') id: string): Promise<boolean> {
    await this.studentService.remove(id);
    return true;
  }

  @Mutation(() => Student)
  async enrollStudent(
    @Args('input') input: EnrollStudentInput,
  ): Promise<Student> {
    return await this.studentService.enrollStudent(
      input.studentId,
      input.courseId,
    );
  }

  @ResolveField(() => [Course])
  async courses(@Parent() student: Student): Promise<Course[]> {
    // In a real application, you would fetch courses from the database
    // For now, we're just returning the courses that are already loaded
    return await Promise.resolve(student.courses || []);
  }
}
