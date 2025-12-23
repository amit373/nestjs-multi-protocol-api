import { Controller, OnModuleInit } from '@nestjs/common';
import { GrpcMethod, RpcException } from '@nestjs/microservices';
import { StudentService } from '../services/student.service';
import { CourseService } from '../services/course.service';
import {
  CreateStudentRequest,
  StudentResponse,
  GetStudentRequest,
  GetAllStudentsResponse,
  UpdateStudentRequest,
  DeleteStudentRequest,
  DeleteStudentResponse,
  EnrollStudentRequest,
} from '../grpc/interfaces/student.interface';

@Controller()
export class GrpcController implements OnModuleInit {
  constructor(
    private readonly studentService: StudentService,
    private readonly courseService: CourseService,
  ) {}

  async onModuleInit(): Promise<void> {
    // Initialization logic if needed
  }

  @GrpcMethod('StudentService', 'CreateStudent')
  async createStudent(data: CreateStudentRequest): Promise<StudentResponse> {
    try {
      const student = await this.studentService.create({
        name: data.name,
        email: data.email,
      });
      return {
        student: {
          ...student,
          createdAt: student.createdAt.toISOString(),
          courses:
            student.courses?.map((course) => ({
              ...course,
              createdAt: course.createdAt.toISOString(),
            })) || [],
        },
      };
    } catch (error) {
      throw new RpcException(
        error instanceof Error ? error.message : 'Unknown error',
      );
    }
  }

  @GrpcMethod('StudentService', 'GetStudent')
  async getStudent(data: GetStudentRequest): Promise<StudentResponse> {
    try {
      const student = await this.studentService.findOne(data.id);
      return {
        student: {
          ...student,
          createdAt: student.createdAt.toISOString(),
          courses:
            student.courses?.map((course) => ({
              ...course,
              createdAt: course.createdAt.toISOString(),
            })) || [],
        },
      };
    } catch (error) {
      throw new RpcException(
        error instanceof Error ? error.message : 'Unknown error',
      );
    }
  }

  @GrpcMethod('StudentService', 'GetAllStudents')
  async getAllStudents(): Promise<GetAllStudentsResponse> {
    try {
      const students = await this.studentService.findAll();
      return {
        students: students.map((student) => ({
          ...student,
          createdAt: student.createdAt.toISOString(),
          courses:
            student.courses?.map((course) => ({
              ...course,
              createdAt: course.createdAt.toISOString(),
            })) || [],
        })),
      };
    } catch (error) {
      throw new RpcException(
        error instanceof Error ? error.message : 'Unknown error',
      );
    }
  }

  @GrpcMethod('StudentService', 'UpdateStudent')
  async updateStudent(data: UpdateStudentRequest): Promise<StudentResponse> {
    try {
      const student = await this.studentService.update(data.id, {
        name: data.name,
        email: data.email,
      });
      return {
        student: {
          ...student,
          createdAt: student.createdAt.toISOString(),
          courses:
            student.courses?.map((course) => ({
              ...course,
              createdAt: course.createdAt.toISOString(),
            })) || [],
        },
      };
    } catch (error) {
      throw new RpcException(
        error instanceof Error ? error.message : 'Unknown error',
      );
    }
  }

  @GrpcMethod('StudentService', 'DeleteStudent')
  async deleteStudent(
    data: DeleteStudentRequest,
  ): Promise<DeleteStudentResponse> {
    try {
      await this.studentService.remove(data.id);
      return { success: true };
    } catch (error) {
      throw new RpcException(
        error instanceof Error ? error.message : 'Unknown error',
      );
    }
  }

  @GrpcMethod('StudentService', 'EnrollStudent')
  async enrollStudent(data: EnrollStudentRequest): Promise<StudentResponse> {
    try {
      const student = await this.studentService.enrollStudent(
        data.studentId,
        data.courseId,
      );
      return {
        student: {
          ...student,
          createdAt: student.createdAt.toISOString(),
          courses:
            student.courses?.map((course) => ({
              ...course,
              createdAt: course.createdAt.toISOString(),
            })) || [],
        },
      };
    } catch (error) {
      throw new RpcException(
        error instanceof Error ? error.message : 'Unknown error',
      );
    }
  }
}
