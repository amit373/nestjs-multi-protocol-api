import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request, Response } from 'express';

@Injectable()
export class ResponseTransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const contextType = context.getType<string>();

    // Do not wrap GraphQL responses; Apollo handles payload shape.
    if (contextType === 'graphql') {
      return next.handle();
    }

    const httpCtx = context.switchToHttp();
    const request = httpCtx.getRequest<Request>();
    const response = httpCtx.getResponse<Response>();

    return next.handle().pipe(
      map((data: unknown) => {
        return {
          statusCode: response.statusCode,
          timestamp: new Date().toISOString(),
          path: request.originalUrl,
          type: 'http',
          data,
        };
      }),
    );
  }
}
