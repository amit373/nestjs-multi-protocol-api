import { Module } from '@nestjs/common';
import { StudentModule } from './student.module';
import { CourseModule } from './course.module';
import { EventsGateway } from '../websockets/events.gateway';

@Module({
  imports: [StudentModule, CourseModule],
  providers: [EventsGateway],
})
export class WebsocketModule {}
