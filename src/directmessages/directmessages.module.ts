import { Module } from '@nestjs/common';
import { DirectmessagesService } from './directmessages.service.js';
import { DirectmessagesController } from './directmessages.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [DirectmessagesController],
  providers: [DirectmessagesService],
})
export class DirectmessagesModule {}
