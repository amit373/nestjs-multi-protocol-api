# Protocol Implementation Guide

## REST API

### Overview
The REST API follows standard HTTP conventions with JSON payloads. It's implemented using NestJS controllers and provides full CRUD functionality for students and courses.

### Key Features
- Full CRUD operations
- Swagger/OpenAPI documentation
- Request validation
- Standard HTTP status codes
- JSON response format

### Endpoints
```
GET    /students          - Get all students
GET    /students/:id      - Get a specific student
POST   /students          - Create a new student
PUT    /students/:id      - Update a student
DELETE /students/:id      - Delete a student
POST   /students/:id/enroll - Enroll student in course

GET    /courses           - Get all courses
GET    /courses/:id       - Get a specific course
POST   /courses           - Create a new course
PUT    /courses/:id       - Update a course
DELETE /courses/:id       - Delete a course
```

### Usage Example
```bash
# Create a student
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'

# Get all students
curl http://localhost:3000/students
```

## GraphQL API

### Overview
The GraphQL API provides a flexible query language that allows clients to request exactly the data they need. It's implemented using Apollo Server with NestJS integration.

### Key Features
- Single endpoint for all operations
- Flexible data fetching
- Real-time subscriptions
- Strong typing with schema validation
- Introspection capabilities

### Schema
```graphql
type Student {
  id: ID!
  name: String!
  email: String!
  createdAt: String!
  courses: [Course!]!
}

type Course {
  id: ID!
  title: String!
  createdAt: String!
  students: [Student!]!
}

type Query {
  students: [Student!]!
  student(id: ID!): Student
  courses: [Course!]!
  course(id: ID!): Course
}

type Mutation {
  createStudent(input: CreateStudentInput!): Student!
  updateStudent(id: ID!, input: CreateStudentInput!): Student!
  deleteStudent(id: ID!): Boolean!
  createCourse(input: CreateCourseInput!): Course!
  updateCourse(id: ID!, input: CreateCourseInput!): Course!
  deleteCourse(id: ID!): Boolean!
  enrollStudent(input: EnrollStudentInput!): Student!
}

input CreateStudentInput {
  name: String!
  email: String!
}

input CreateCourseInput {
  title: String!
}

input EnrollStudentInput {
  studentId: ID!
  courseId: ID!
}
```

### Usage Example
```bash
# Create a student
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "mutation { createStudent(input: { name: \"John Doe\", email: \"john@example.com\" }) { id name email } }"}'

# Get all students with their courses
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ students { id name email courses { id title } } }"}'
```

## gRPC API

### Overview
The gRPC API provides high-performance, strongly-typed RPC communication using Protocol Buffers. It's ideal for service-to-service communication.

### Key Features
- Binary protocol over HTTP/2
- Strong typing with code generation
- Streaming capabilities
- Low latency and small payloads
- Language-agnostic

### Protocol Definition
```protobuf
syntax = "proto3";

package student;

service StudentService {
  rpc CreateStudent(CreateStudentRequest) returns (StudentResponse);
  rpc GetStudent(GetStudentRequest) returns (StudentResponse);
  rpc GetAllStudents(GetAllStudentsRequest) returns (GetAllStudentsResponse);
  rpc UpdateStudent(UpdateStudentRequest) returns (StudentResponse);
  rpc DeleteStudent(DeleteStudentRequest) returns (DeleteStudentResponse);
  rpc EnrollStudent(EnrollStudentRequest) returns (StudentResponse);
}

message Student {
  string id = 1;
  string name = 2;
  string email = 3;
  string createdAt = 4;
  repeated Course courses = 5;
}

message Course {
  string id = 1;
  string title = 2;
  string createdAt = 3;
}

message CreateStudentRequest {
  string name = 1;
  string email = 2;
}

message StudentResponse {
  Student student = 1;
}

// ... other message definitions
```

### Usage Example
Using a gRPC client:
```javascript
const client = new studentProto.student.StudentService(
  'localhost:50051',
  grpc.credentials.createInsecure(),
);

// Create a student
client.CreateStudent({
  name: 'John Doe',
  email: 'john@example.com'
}, (error, response) => {
  if (!error) {
    console.log('Student created:', response.student);
  }
});
```

## WebSocket API

### Overview
The WebSocket API enables real-time, bidirectional communication between clients and the server. It's perfect for applications requiring instant updates.

### Key Features
- Real-time bidirectional communication
- Persistent connections
- Event-driven architecture
- Low latency
- Broadcasting capabilities

### Events
```
Client → Server:
- createStudent - Create a new student
- enrollStudent - Enroll a student in a course

Server → Client:
- studentCreated - Notification when a student is created
- studentEnrolled - Notification when a student is enrolled
- studentCreatedSuccess - Success response for createStudent
- studentCreatedError - Error response for createStudent
- studentEnrolledSuccess - Success response for enrollStudent
- studentEnrolledError - Error response for enrollStudent
```

### Usage Example
Using Socket.IO client:
```javascript
const socket = io('http://localhost:3000');

// Listen for real-time events
socket.on('studentCreated', (student) => {
  console.log('New student created:', student);
});

// Create a student
socket.emit('createStudent', {
  name: 'John Doe',
  email: 'john@example.com'
});
```