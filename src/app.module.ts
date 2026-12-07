import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { ChannelsModule } from './channels/channels.module.js';
import { UsersModule } from './users/users.module.js';
import { MessagesModule } from './messages/messages.module.js';
import { DirectmessagesModule } from './directmessages/directmessages.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ChannelsModule, UsersModule, MessagesModule, DirectmessagesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
