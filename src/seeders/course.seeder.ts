import { DataSource } from 'typeorm';
import { Course } from '../entities/course.entity';
import { Seeder } from './seeder.interface';
import { Logger } from '@nestjs/common';

export class CourseSeeder implements Seeder {
  private readonly logger = new Logger(CourseSeeder.name);

  constructor(private readonly dataSource: DataSource) {}

  async run(): Promise<void> {
    const courseRepository = this.dataSource.getRepository(Course);

    const courses = [
      {
        title: 'Introduction to Computer Science',
      },
      {
        title: 'Advanced Mathematics',
      },
      {
        title: 'Database Systems',
      },
    ];

    for (const courseData of courses) {
      const existingCourse = await courseRepository.findOne({
        where: { title: courseData.title },
      });

      if (!existingCourse) {
        const course = courseRepository.create(courseData);
        await courseRepository.save(course);
        this.logger.log(`Seeded course: ${course.title}`);
      }
    }
  }
}
