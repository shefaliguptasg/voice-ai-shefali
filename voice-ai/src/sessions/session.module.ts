import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConversationSession, SessionSchema } from './schema/session.schema';
import { ConversationEvent, EventSchema } from './schema/event.schema';
import { SessionsController } from './session.controller';
import { SessionsService } from './session.service';
import { SessionsRepository } from './session.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ConversationSession.name, schema: SessionSchema },
      { name: ConversationEvent.name, schema: EventSchema },
    ]),
  ],
  controllers: [SessionsController],
  providers: [SessionsService, SessionsRepository],
})
export class SessionModule {}
