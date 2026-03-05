import { IsEnum, IsObject, IsString } from 'class-validator';

export class CreateEventDto {
  @IsString()
  eventId: string;

  @IsEnum(['user_speech', 'bot_speech', 'system'])
  type: string;

  @IsObject()
  payload: Record<string, any>;
}
