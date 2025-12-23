import {
  WebSocketGateway,
  SubscribeMessage,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { StudentService } from '../services/student.service';
import { CreateStudentDto } from '../dto/create-student.dto';
import { EnrollStudentDto } from '../dto/enroll-student.dto';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(EventsGateway.name);

  constructor(private readonly studentService: StudentService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('createStudent')
  async handleCreateStudent(client: Socket, payload: CreateStudentDto) {
    try {
      const student = await this.studentService.create(payload);
      // Emit event to all clients
      this.server.emit('studentCreated', student);
      client.emit('studentCreatedSuccess', student);
    } catch (error) {
      client.emit('studentCreatedError', error.message);
    }
  }

  @SubscribeMessage('enrollStudent')
  async handleEnrollStudent(client: Socket, payload: EnrollStudentDto) {
    try {
      const student = await this.studentService.enrollStudent(
        payload.studentId,
        payload.courseId,
      );
      // Emit event to all clients
      this.server.emit('studentEnrolled', {
        studentId: payload.studentId,
        courseId: payload.courseId,
        student,
      });
      client.emit('studentEnrolledSuccess', student);
    } catch (error) {
      client.emit('studentEnrolledError', error.message);
    }
  }
}
