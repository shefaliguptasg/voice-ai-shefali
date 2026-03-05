import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateSessionDto } from './dto/create-session.dto';
import { CreateEventDto } from './dto/create-event.dto';
import { SessionsRepository } from './session.repository';
import { MongooseError } from 'mongoose';

@Injectable()
export class SessionsService {
  constructor(private readonly repository: SessionsRepository) {}

  async createOrUpsertSession(dto: CreateSessionDto) {
    return this.repository.upsertSession({
      ...dto,
      status: 'active',
      startedAt: new Date(),
      endedAt: null,
    });
  }

  async addEvent(sessionId: string, dto: CreateEventDto) {
    const session = await this.repository.findSession(sessionId);
    if (!session) {
      throw new NotFoundException('Session not found');
    }

    try {
      return await this.repository.createEvent({
        ...dto,
        sessionId,
        timestamp: new Date(),
      });
    } catch (err: unknown) {
      if (
        err instanceof MongooseError &&
        err.message.includes('duplicate key error')
      ) {
        throw new ConflictException('Duplicate event');
      }
      throw err;
    }
  }

  async getSession(sessionId: string, limit = 10, offset = 0) {
    const session = await this.repository.findSession(sessionId);
    if (!session) {
      throw new NotFoundException('Session not found');
    }

    const { events, total } = await this.repository.findEvents(
      sessionId,
      limit,
      offset,
    );

    return {
      session,
      events,
      pagination: {
        limit,
        offset,
        total,
      },
    };
  }

  async completeSession(sessionId: string) {
    const updated = await this.repository.completeSession(
      sessionId,
      new Date(),
    );

    if (updated) return updated;

    const existing = await this.repository.findSession(sessionId);
    if (!existing) throw new NotFoundException('Session not found');

    return existing;
  }
}
