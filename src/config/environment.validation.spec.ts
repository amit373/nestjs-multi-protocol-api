import {
  Environment,
  EnvironmentVariables,
  validate,
} from './environment.validation';

describe('EnvironmentValidation', () => {
  it('should validate correct environment variables', () => {
    const config = {
      NODE_ENV: Environment.Test,
      DB_HOST: 'localhost',
      DB_PORT: 5432,
      DB_USERNAME: 'postgres',
      DB_PASSWORD: 'postgres',
      DB_NAME: 'student_management_test',
      PORT: 3000,
    };

    expect(() => validate(config)).not.toThrow();
  });

  it('should throw error for missing required variables', () => {
    const config = {
      NODE_ENV: Environment.Test,
      // Missing other required variables
    };

    expect(() => validate(config)).toThrow();
  });

  it('should throw error for invalid NODE_ENV', () => {
    const config = {
      NODE_ENV: 'invalid-env',
      DB_HOST: 'localhost',
      DB_PORT: 5432,
      DB_USERNAME: 'postgres',
      DB_PASSWORD: 'postgres',
      DB_NAME: 'student_management_test',
      PORT: 3000,
    };

    expect(() => validate(config)).toThrow();
  });

  it('should throw error for invalid DB_PORT type', () => {
    const config = {
      NODE_ENV: Environment.Test,
      DB_HOST: 'localhost',
      DB_PORT: 'invalid-port',
      DB_USERNAME: 'postgres',
      DB_PASSWORD: 'postgres',
      DB_NAME: 'student_management_test',
      PORT: 3000,
    };

    expect(() => validate(config)).toThrow();
  });

  it('should throw error for invalid PORT type', () => {
    const config = {
      NODE_ENV: Environment.Test,
      DB_HOST: 'localhost',
      DB_PORT: 5432,
      DB_USERNAME: 'postgres',
      DB_PASSWORD: 'postgres',
      DB_NAME: 'student_management_test',
      PORT: 'invalid-port',
    };

    expect(() => validate(config)).toThrow();
  });
});
