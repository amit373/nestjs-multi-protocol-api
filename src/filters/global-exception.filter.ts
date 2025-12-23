import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { GqlArgumentsHost } from '@nestjs/graphql';
import { Request, Response } from 'express';
import { Logger } from '@nestjs/common';

type HttpAdapterLike = {
  getRequestUrl: (request: Request) => string;
  reply: (response: Response, body: unknown, statusCode: number) => void;
};

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const httpAdapter = this.httpAdapterHost.httpAdapter as HttpAdapterLike;

    // Determine context (HTTP vs GraphQL) to avoid undefined request
    const contextType = host.getType<string>();
    const isGraphQL = contextType === 'graphql';
    const httpCtx = isGraphQL ? null : host.switchToHttp();

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const rawError =
      exception instanceof HttpException
        ? exception.getResponse()
        : { message: 'Internal server error' };
    const displayMessage =
      typeof rawError === 'string'
        ? rawError
        : (rawError as { message?: string }).message || 'Internal server error';

    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      path: this.getRequestPath(host, httpAdapter),
      type: isGraphQL ? 'graphql' : 'http',
      message: displayMessage,
    };

    // For HTTP, use httpAdapter reply; for GraphQL, rethrow formatted error
    if (!isGraphQL && httpCtx) {
      httpAdapter.reply(
        httpCtx.getResponse<Response>(),
        responseBody,
        httpStatus,
      );
    } else {
      // Log server-side for debugging; response remains compact
      if (process.env.NODE_ENV !== 'production') {
        const stack =
          exception instanceof Error ? exception.stack : String(exception);
        this.logger.error('[GraphQL Exception]', stack);
      }
      // In GraphQL, throw HttpException with the same shape as REST
      const gqlException = new HttpException(responseBody, httpStatus);
      (gqlException as HttpException & { message?: string }).message =
        displayMessage;
      throw gqlException;
    }
  }

  private getRequestPath(
    host: ArgumentsHost,
    httpAdapter: HttpAdapterLike,
  ): string {
    try {
      const contextType = host.getType<string>();
      if (contextType === 'graphql') {
        const gqlHost = GqlArgumentsHost.create(host);
        const ctx = gqlHost.getContext<{ req?: Request }>();
        return ctx?.req?.originalUrl || '/graphql';
      }
      const httpCtx = host.switchToHttp();
      return httpAdapter.getRequestUrl(httpCtx.getRequest<Request>());
    } catch {
      return '/unknown';
    }
  }
}
