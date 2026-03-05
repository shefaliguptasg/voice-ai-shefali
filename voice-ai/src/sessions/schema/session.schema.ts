import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SessionDocument = ConversationSession & Document;

@Schema({ timestamps: false })
export class ConversationSession {
  @Prop({ required: true })
  sessionId: string;
  @Prop({
    required: true,
    enum: ['initiated', 'active', 'completed', 'failed'],
    default: 'initiated',
  })
  status: string;

  @Prop({ required: true })
  language: string;

  @Prop({ required: true })
  startedAt: Date;

  @Prop({ type: Date, default: null })
  endedAt: Date | null;

  @Prop({ type: Object })
  metadata?: Record<string, any>;
}

export const SessionSchema = SchemaFactory.createForClass(ConversationSession);

SessionSchema.index({ sessionId: 1 }, { unique: true });
