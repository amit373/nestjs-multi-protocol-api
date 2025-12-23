import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { databaseConfig } from '../config/database.config';
import { StudentModule } from './student.module';
import { CourseModule } from './course.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GraphQLError, GraphQLFormattedError } from 'graphql';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { WebsocketModule } from './websocket.module';
import { GrpcModule } from './grpc.module';
import { GraphqlModule } from './graphql.module';
import { LatencyInterceptor } from '../interceptors/latency.interceptor';
import { PayloadSizeInterceptor } from '../interceptors/payload-size.interceptor';
import { GlobalExceptionFilter } from '../filters/global-exception.filter';
import { validate } from '../config/environment.validation';
import { ConfigurationService } from '../config/configuration.service';
import { HttpStatus } from '@nestjs/common';
import { ResponseTransformInterceptor } from '../interceptors/response-transform.interceptor';
import { GqlThrottlerGuard } from '../guards/gql-throttler.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
      envFilePath: process.env.NODE_ENV
        ? `.env.${process.env.NODE_ENV}`
        : '.env',
      ignoreEnvFile: false, // Still try to load .env file if it exists
      // Environment variables from Docker will override .env file values
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) =>
        databaseConfig(new ConfigurationService(configService)),
      inject: [ConfigService],
    }),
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
      introspection: true, // Enable introspection for schema loading
      csrfPrevention: false, // Disable CSRF for GraphQL Playground to work
      formatError: (error: GraphQLError): GraphQLFormattedError => {
        const extensions = error.extensions as
          | Record<string, unknown>
          | undefined;
        const response = extensions?.response as
          | {
              statusCode?: number;
              timestamp?: string;
              path?: string;
              type?: string;
              message?: string;
            }
          | undefined;

        if (response && typeof response === 'object') {
          return {
            message: response.message ?? 'Internal server error',
            extensions: {
              statusCode: response.statusCode,
              timestamp: response.timestamp,
              path: response.path,
              type: response.type,
            },
          };
        }

        // Fallback to a consistent shape if no response exists
        const statusCode =
          typeof extensions?.status === 'number'
            ? extensions.status
            : HttpStatus.INTERNAL_SERVER_ERROR;

        return {
          message: error.message || 'Internal server error',
          extensions: {
            statusCode,
            timestamp: new Date().toISOString(),
            path: '/graphql',
            type: 'graphql',
          },
        };
      },
    }),
    GraphqlModule,
    WebsocketModule,
    GrpcModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: GqlThrottlerGuard,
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
      provide: APP_INTERCEPTOR,
      useClass: ResponseTransformInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class AppModule {}
