import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CourseService } from './course.service';
import { Course } from '../entities/course.entity';
import { CreateCourseDto } from '../dto/create-course.dto';

describe('CourseService', () => {
  let service: CourseService;
  let courseRepository: Repository<Course>;

  const mockCourseRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourseService,
        {
          provide: getRepositoryToken(Course),
          useValue: mockCourseRepository,
        },
      ],
    }).compile();

    service = module.get<CourseService>(CourseService);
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
    it('should create a course', async () => {
      const createCourseDto: CreateCourseDto = {
        title: 'Computer Science',
      };

      const course = new Course();
      course.id = '1';
      course.title = createCourseDto.title;
      course.createdAt = new Date();

      mockCourseRepository.create.mockReturnValue(course);
      mockCourseRepository.save.mockResolvedValue(course);

      const result = await service.create(createCourseDto);

      expect(result).toEqual(course);
      expect(courseRepository.create).toHaveBeenCalledWith(createCourseDto);
      expect(courseRepository.save).toHaveBeenCalledWith(course);
    });
  });

  describe('findAll', () => {
    it('should return all courses', async () => {
      const courses = [
        {
          id: '1',
          title: 'Computer Science',
          createdAt: new Date(),
          students: [],
        },
      ];

      mockCourseRepository.find.mockResolvedValue(courses);

      const result = await service.findAll();

      expect(result).toEqual(courses);
      expect(courseRepository.find).toHaveBeenCalledWith({
        relations: ['students'],
      });
    });
  });

  describe('findOne', () => {
    it('should return a course by id', async () => {
      const course = {
        id: '1',
        title: 'Computer Science',
        createdAt: new Date(),
        students: [],
      };

      mockCourseRepository.findOne.mockResolvedValue(course);

      const result = await service.findOne('1');

      expect(result).toEqual(course);
      expect(courseRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        relations: ['students'],
      });
    });

    it('should throw an error if course is not found', async () => {
      mockCourseRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('1')).rejects.toThrow(
        'Course with ID 1 not found',
      );
    });
  });

  describe('update', () => {
    it('should update a course', async () => {
      const existingCourse = {
        id: '1',
        title: 'Computer Science',
        createdAt: new Date(),
        students: [],
      };

      const updateCourseDto = {
        title: 'Advanced Computer Science',
      };

      const updatedCourse = {
        ...existingCourse,
        ...updateCourseDto,
      };

      mockCourseRepository.findOne.mockResolvedValue(existingCourse);
      mockCourseRepository.save.mockResolvedValue(updatedCourse);

      const result = await service.update('1', updateCourseDto);

      expect(result).toEqual(updatedCourse);
      expect(courseRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        relations: ['students'],
      });
      expect(courseRepository.save).toHaveBeenCalledWith(updatedCourse);
    });
  });

  describe('remove', () => {
    it('should remove a course', async () => {
      const course = {
        id: '1',
        title: 'Computer Science',
        createdAt: new Date(),
        students: [],
      };

      mockCourseRepository.findOne.mockResolvedValue(course);
      mockCourseRepository.remove.mockResolvedValue(undefined);

      await service.remove('1');

      expect(courseRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        relations: ['students'],
      });
      expect(courseRepository.remove).toHaveBeenCalledWith(course);
    });
  });
});
