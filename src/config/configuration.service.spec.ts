import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { ConfigurationService } from './configuration.service';
import { validate } from './environment.validation';

describe('ConfigurationService', () => {
  let service: ConfigurationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          validate,
          envFilePath: '.env.test',
        }),
      ],
      providers: [ConfigurationService],
    }).compile();

    service = module.get<ConfigurationService>(ConfigurationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should have database configuration', () => {
    expect(service.dbHost).toEqual('localhost');
    expect(service.dbPort).toEqual(5432);
    expect(service.dbUsername).toEqual('postgres');
    expect(service.dbPassword).toEqual('postgres');
    expect(service.dbName).toEqual('student_management_test');
  });

  it('should have application configuration', () => {
    expect(service.port).toEqual(3000);
  });

  it('should detect environment correctly', () => {
    expect(service.isTest).toBeTruthy();
    expect(service.isDevelopment).toBeFalsy();
    expect(service.isProduction).toBeFalsy();
  });
});
