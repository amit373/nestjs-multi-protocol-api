import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { TestAppModule } from './../src/modules/test-app.module';
import { config } from 'dotenv';

// Load test environment variables
config({ path: '.env.test' });

describe('GraphQL API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [TestAppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('students query', () => {
    it('should return all students', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({
          query: '{ students { id name email } }',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('students');
          expect(Array.isArray(res.body.data.students)).toBe(true);
        });
    });
  });

  describe('createStudent mutation', () => {
    it('should create a student', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({
          query: `
            mutation {
              createStudent(input: {
                name: "John Doe"
                email: "john.doe@example.com"
              }) {
                id
                name
                email
              }
            }
          `,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.data.createStudent).toHaveProperty('id');
          expect(res.body.data.createStudent.name).toBe('John Doe');
          expect(res.body.data.createStudent.email).toBe(
            'john.doe@example.com',
          );
        });
    });

    it('should reject invalid data', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({
          query: `
            mutation {
              createStudent(input: {
                name: ""
                email: "invalid-email"
              }) {
                id
                name
                email
              }
            }
          `,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.errors).toBeDefined();
        });
    });
  });

  describe('courses query', () => {
    it('should return all courses', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({
          query: '{ courses { id title } }',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('courses');
          expect(Array.isArray(res.body.data.courses)).toBe(true);
        });
    });
  });

  describe('createCourse mutation', () => {
    it('should create a course', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({
          query: `
            mutation {
              createCourse(input: {
                title: "Computer Science"
              }) {
                id
                title
              }
            }
          `,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.data.createCourse).toHaveProperty('id');
          expect(res.body.data.createCourse.title).toBe('Computer Science');
        });
    });
  });
});
