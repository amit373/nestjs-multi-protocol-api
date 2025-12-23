import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EnrollStudentDto {
  @ApiProperty({
    description: 'ID of the student to enroll',
    example: '3f1c8d83-1e75-4cb4-9b57-0c6fa2e8f4c2',
    format: 'uuid',
  })
  @IsString()
  @IsUUID()
  @IsNotEmpty()
  studentId: string;

  @ApiProperty({
    description: 'ID of the course to enroll the student in',
    example: 'a7c2b1f4-2f22-4d19-8c7d-33c9e1f8d5b9',
    format: 'uuid',
  })
  @IsString()
  @IsUUID()
  @IsNotEmpty()
  courseId: string;
}
