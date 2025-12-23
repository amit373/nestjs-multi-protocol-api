import { DataSource } from 'typeorm';
import { Student } from '../entities/student.entity';
import { Seeder } from './seeder.interface';
import { Logger } from '@nestjs/common';

export class StudentSeeder implements Seeder {
  private readonly logger = new Logger(StudentSeeder.name);

  constructor(private readonly dataSource: DataSource) {}

  async run(): Promise<void> {
    const studentRepository = this.dataSource.getRepository(Student);

    const students = [
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
      },
      {
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
      },
    ];

    for (const studentData of students) {
      const existingStudent = await studentRepository.findOne({
        where: { email: studentData.email },
      });

      if (!existingStudent) {
        const student = studentRepository.create(studentData);
        await studentRepository.save(student);
        this.logger.log(`Seeded student: ${student.name}`);
      }
    }
  }
}
