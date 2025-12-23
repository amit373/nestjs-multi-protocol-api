import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { StudentModule } from './student.module';
import { CourseModule } from './course.module';
import { GrpcController } from '../grpc/grpc.controller';

@Module({
  imports: [
    StudentModule,
    CourseModule,
    ClientsModule.register([
      {
        name: 'GRPC_CLIENT_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'student',
          protoPath: join(__dirname, '../../proto/student.proto'),
        },
      },
    ]),
  ],
  controllers: [GrpcController],
})
export class GrpcModule {}
