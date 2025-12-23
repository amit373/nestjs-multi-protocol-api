import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { TestAppModule } from './../src/modules/test-app.module';
import { config } from 'dotenv';

// Load test environment variables
config({ path: '.env.test' });

describe('REST API (e2e)', () => {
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

  describe('/students (POST)', () => {
    it('should create a student', () => {
      return request(app.getHttpServer())
        .post('/students')
        .send({
          name: 'John Doe',
          email: 'john.doe@example.com',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.name).toBe('John Doe');
          expect(res.body.email).toBe('john.doe@example.com');
        });
    });

    it('should reject invalid data', () => {
      return request(app.getHttpServer())
        .post('/students')
        .send({
          name: '',
          email: 'invalid-email',
        })
        .expect(400);
    });
  });

  describe('/students (GET)', () => {
    it('should return all students', () => {
      return request(app.getHttpServer())
        .get('/students')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('/students/:id (GET)', () => {
    let studentId: string;

    beforeEach((done) => {
      request(app.getHttpServer())
        .post('/students')
        .send({
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
        })
        .end((err, res) => {
          studentId = res.body.id;
          done();
        });
    });

    it('should return a student by id', () => {
      return request(app.getHttpServer())
        .get(`/students/${studentId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(studentId);
          expect(res.body.name).toBe('Jane Smith');
        });
    });

    it('should return 404 for non-existent student', () => {
      return request(app.getHttpServer())
        .get('/students/invalid-id')
        .expect(404);
    });
  });

  describe('/courses (POST)', () => {
    it('should create a course', () => {
      return request(app.getHttpServer())
        .post('/courses')
        .send({
          title: 'Computer Science',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.title).toBe('Computer Science');
        });
    });
  });
});
