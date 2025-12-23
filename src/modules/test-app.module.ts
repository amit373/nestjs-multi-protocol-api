import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { StudentModule } from './student.module';
import { CourseModule } from './course.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GraphQLError, GraphQLFormattedError } from 'graphql';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';
import { WebsocketModule } from './websocket.module';
import { GrpcModule } from './grpc.module';
import { GraphqlModule } from './graphql.module';
import { LatencyInterceptor } from '../interceptors/latency.interceptor';
import { PayloadSizeInterceptor } from '../interceptors/payload-size.interceptor';
import { GlobalExceptionFilter } from '../filters/global-exception.filter';
import { validate } from '../config/environment.validation';
import { testDatabaseConfig } from '../config/test-database.config';
import { AppController } from '../app.controller';
import { AppService } from '../app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
      envFilePath: '.env.test',
    }),
    TypeOrmModule.forRoot(testDatabaseConfig()),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    StudentModule,
    CourseModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
      playground: true,
      formatError: (error: GraphQLError) => {
        const graphQLFormattedError: GraphQLFormattedError = {
          message: error.message,
          extensions: error.extensions,
        };
        return graphQLFormattedError;
      },
    }),
    GraphqlModule,
    WebsocketModule,
    GrpcModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LatencyInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: PayloadSizeInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class TestAppModule {}
