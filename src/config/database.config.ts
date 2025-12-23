import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Student } from '../entities/student.entity';
import { Course } from '../entities/course.entity';
import { ConfigurationService } from './configuration.service';

export const databaseConfig = (
  configurationService: ConfigurationService,
): TypeOrmModuleOptions => {
  const host = configurationService.dbHost;
  // Disable SSL for local/Docker connections (localhost, db, or 127.0.0.1)
  const isLocalConnection =
    host === 'localhost' ||
    host === 'db' ||
    host === '127.0.0.1' ||
    host.startsWith('172.') || // Docker internal network
    host.startsWith('192.168.'); // Local network

  return {
    type: 'postgres',
    host: host,
    port: configurationService.dbPort,
    username: configurationService.dbUsername,
    password: configurationService.dbPassword,
    database: configurationService.dbName,
    entities: [Student, Course],
    synchronize: false, // Always false in production
    migrations: ['dist/migrations/*.js'],
    migrationsRun: false,
    ssl:
      configurationService.isProduction && !isLocalConnection
        ? { rejectUnauthorized: false }
        : false,
  };
};
