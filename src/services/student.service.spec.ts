import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudentService } from './student.service';
import { Student } from '../entities/student.entity';
import { Course } from '../entities/course.entity';
import { CreateStudentDto } from '../dto/create-student.dto';

describe('StudentService', () => {
  let service: StudentService;
  let studentRepository: Repository<Student>;
  let courseRepository: Repository<Course>;

  const mockStudentRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  const mockCourseRepository = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StudentService,
        {
          provide: getRepositoryToken(Student),
          useValue: mockStudentRepository,
        },
        {
          provide: getRepositoryToken(Course),
          useValue: mockCourseRepository,
        },
      ],
    }).compile();

    service = module.get<StudentService>(StudentService);
    studentRepository = module.get<Repository<Student>>(
      getRepositoryToken(Student),
    );
    courseRepository = module.get<Repository<Course>>(
      getRepositoryToken(Course),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a student', async () => {
      const createStudentDto: CreateStudentDto = {
        name: 'John Doe',
        email: 'john.doe@example.com',
      };

      const student = new Student();
      student.id = '1';
      student.name = createStudentDto.name;
      student.email = createStudentDto.email;
      student.createdAt = new Date();

      mockStudentRepository.create.mockReturnValue(student);
      mockStudentRepository.save.mockResolvedValue(student);

      const result = await service.create(createStudentDto);

      expect(result).toEqual(student);
      expect(studentRepository.create).toHaveBeenCalledWith(createStudentDto);
      expect(studentRepository.save).toHaveBeenCalledWith(student);
    });
  });

  describe('findAll', () => {
    it('should return all students', async () => {
      const students = [
        {
          id: '1',
          name: 'John Doe',
          email: 'john.doe@example.com',
          createdAt: new Date(),
          courses: [],
        },
      ];

      mockStudentRepository.find.mockResolvedValue(students);

      const result = await service.findAll();

      expect(result).toEqual(students);
      expect(studentRepository.find).toHaveBeenCalledWith({
        relations: ['courses'],
      });
    });
  });

  describe('findOne', () => {
    it('should return a student by id', async () => {
      const student = {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        createdAt: new Date(),
        courses: [],
      };

      mockStudentRepository.findOne.mockResolvedValue(student);

      const result = await service.findOne('1');

      expect(result).toEqual(student);
      expect(studentRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        relations: ['courses'],
      });
    });

    it('should throw an error if student is not found', async () => {
      mockStudentRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('1')).rejects.toThrow(
        'Student with ID 1 not found',
      );
    });
  });

  describe('update', () => {
    it('should update a student', async () => {
      const existingStudent = {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        createdAt: new Date(),
        courses: [],
      };

      const updateStudentDto = {
        name: 'John Smith',
      };

      const updatedStudent = {
        ...existingStudent,
        ...updateStudentDto,
      };

      mockStudentRepository.findOne.mockResolvedValue(existingStudent);
      mockStudentRepository.save.mockResolvedValue(updatedStudent);

      const result = await service.update('1', updateStudentDto);

      expect(result).toEqual(updatedStudent);
      expect(studentRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        relations: ['courses'],
      });
      expect(studentRepository.save).toHaveBeenCalledWith(updatedStudent);
    });
  });

  describe('remove', () => {
    it('should remove a student', async () => {
      const student = {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        createdAt: new Date(),
        courses: [],
      };

      mockStudentRepository.findOne.mockResolvedValue(student);
      mockStudentRepository.remove.mockResolvedValue(undefined);

      await service.remove('1');

      expect(studentRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        relations: ['courses'],
      });
      expect(studentRepository.remove).toHaveBeenCalledWith(student);
    });
  });

  describe('enrollStudent', () => {
    it('should enroll a student in a course', async () => {
      const student = {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        createdAt: new Date(),
        courses: [],
      };

      const course = {
        id: '1',
        title: 'Computer Science',
        createdAt: new Date(),
        students: [],
      };

      mockStudentRepository.findOne.mockResolvedValue(student);
      mockCourseRepository.findOne.mockResolvedValue(course);
      mockStudentRepository.save.mockResolvedValue({
        ...student,
        courses: [course],
      });

      const result = await service.enrollStudent('1', '1');

      expect(result.courses).toHaveLength(1);
      expect(result.courses[0]).toEqual(course);
      expect(studentRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        relations: ['courses'],
      });
      expect(courseRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(studentRepository.save).toHaveBeenCalledWith({
        ...student,
        courses: [course],
      });
    });

    it('should throw an error if course is not found', async () => {
      const student = {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        createdAt: new Date(),
        courses: [],
      };

      mockStudentRepository.findOne.mockResolvedValue(student);
      mockCourseRepository.findOne.mockResolvedValue(null);

      await expect(service.enrollStudent('1', '1')).rejects.toThrow(
        'Course with ID 1 not found',
      );
    });
  });
});
