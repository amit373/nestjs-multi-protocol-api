import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class PayloadSizeInterceptor implements NestInterceptor {
  private readonly logger = new Logger(PayloadSizeInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((data) => {
        const payloadSize = JSON.stringify(data).length;
        this.logger.log(`${context.getHandler().name}: ${payloadSize} bytes`);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return data;
      }),
    );
  }
}
