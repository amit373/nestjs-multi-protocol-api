// This file will be auto-generated when we compile the protobuf
// For now, we'll define the interfaces manually

export interface Student {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  courses: Course[];
}

export interface Course {
  id: string;
  title: string;
  createdAt: string;
}

export interface CreateStudentRequest {
  name: string;
  email: string;
}

export interface StudentResponse {
  student: Student;
}

export interface GetStudentRequest {
  id: string;
}

export interface GetAllStudentsRequest {
  // This interface is intentionally left empty as no parameters are needed
}

export interface GetAllStudentsResponse {
  students: Student[];
}

export interface UpdateStudentRequest {
  id: string;
  name: string;
  email: string;
}

export interface DeleteStudentRequest {
  id: string;
}

export interface DeleteStudentResponse {
  success: boolean;
}

export interface EnrollStudentRequest {
  studentId: string;
  courseId: string;
}
