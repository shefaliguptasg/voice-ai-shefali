import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConversationEvent, EventDocument } from './schema/event.schema';
import { ConversationSession, SessionDocument } from './schema/session.schema';

@Injectable()
export class SessionsRepository {
  constructor(
    @InjectModel(ConversationSession.name)
    private sessionModel: Model<SessionDocument>,
    @InjectModel(ConversationEvent.name)
    private eventModel: Model<EventDocument>,
  ) {}

  async upsertSession(data: Partial<ConversationSession>) {
    return this.sessionModel.findOneAndUpdate(
      { sessionId: data.sessionId },
      { $setOnInsert: data },
      { new: true, upsert: true },
    );
  }

  async findSession(sessionId: string) {
    return this.sessionModel.findOne({ sessionId });
  }

  async completeSession(sessionId: string, endedAt: Date) {
    return this.sessionModel.findOneAndUpdate(
      { sessionId, status: { $ne: 'completed' } },
      { $set: { status: 'completed', endedAt } },
      { new: true },
    );
  }

  async createEvent(data: Partial<ConversationEvent>) {
    return this.eventModel.create(data);
  }

  async findEvents(sessionId: string, limit: number, offset: number) {
    const [events, total] = await Promise.all([
      this.eventModel
        .find({ sessionId })
        .sort({ timestamp: 1 })
        .skip(offset)
        .limit(limit),
      this.eventModel.countDocuments({ sessionId }),
    ]);

    return { events, total };
  }
}
