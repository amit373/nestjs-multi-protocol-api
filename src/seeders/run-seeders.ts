import { AppDataSource } from '../config/data-source';
import { StudentSeeder } from './student.seeder';
import { CourseSeeder } from './course.seeder';
import { config } from 'dotenv';
import { Logger } from '@nestjs/common';

// Load environment variables based on NODE_ENV
const envFile = process.env.NODE_ENV
  ? `.env.${process.env.NODE_ENV}`
  : '.env';
config({ path: envFile });
const logger = new Logger('Seeder');

async function runSeeders() {
  try {
    await AppDataSource.initialize();
    logger.log('DataSource initialized');

    // Run seeders in order
    const studentSeeder = new StudentSeeder(AppDataSource);
    await studentSeeder.run();

    const courseSeeder = new CourseSeeder(AppDataSource);
    await courseSeeder.run();

    logger.log('Seeders executed successfully');
    await AppDataSource.destroy();
  } catch (error) {
    logger.error('Error running seeders:', error as Error);
    process.exit(1);
  }
}

runSeeders();
