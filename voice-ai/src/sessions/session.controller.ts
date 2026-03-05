import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateSessionDto } from './dto/create-session.dto';
import { CreateEventDto } from './dto/create-event.dto';
import { SessionsService } from './session.service';

@Controller('sessions')
export class SessionsController {
  constructor(private readonly service: SessionsService) {}

  @Post()
  createSession(@Body() dto: CreateSessionDto) {
    return this.service.createOrUpsertSession(dto);
  }

  @Post(':sessionId/events')
  addEvent(@Param('sessionId') sessionId: string, @Body() dto: CreateEventDto) {
    return this.service.addEvent(sessionId, dto);
  }

  @Get(':sessionId')
  getSession(
    @Param('sessionId') sessionId: string,
    @Query('limit') limit = 10,
    @Query('offset') offset = 0,
  ) {
    return this.service.getSession(sessionId, Number(limit), Number(offset));
  }

  @Post(':sessionId/complete')
  complete(@Param('sessionId') sessionId: string) {
    return this.service.completeSession(sessionId);
  }
}
