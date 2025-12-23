import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

@InputType()
export class EnrollStudentInput {
  @Field()
  @IsString()
  @IsUUID()
  @IsNotEmpty()
  studentId: string;

  @Field()
  @IsString()
  @IsUUID()
  @IsNotEmpty()
  courseId: string;
}
