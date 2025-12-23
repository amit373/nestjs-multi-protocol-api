import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppModule } from './modules/app.module';
import { config } from 'dotenv';
import { Logger } from '@nestjs/common';

// Load environment variables
config();

async function bootstrap(): Promise<void> {
  const logger = new Logger('GrpcBootstrap');
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'student',
        protoPath: join(__dirname, '../proto/student.proto'),
        // You can add more gRPC specific options here if needed
      },
    },
  );
  await app.listen();
  logger.log('gRPC microservice is running');
}

void bootstrap();
