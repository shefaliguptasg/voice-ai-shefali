import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { SessionModule } from './sessions/session.module';

@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost:27017'), SessionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
