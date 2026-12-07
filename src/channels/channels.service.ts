import { Injectable } from '@nestjs/common';
import { CreateChannelDto } from './dto/create-channel.dto.js';
import { UpdateChannelDto } from './dto/update-channel.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ChannelsService {
  constructor(private readonly db: PrismaService){}

  newMessage(channelId: number, senderId: number, content: string) {
    return this.db.message.create({
      data: {
        content,
        channelId,
        senderId
      },
    })
  }
  create(createChannelDto: CreateChannelDto) {
    return 'This action adds a new channel';
  }

  findAll() {
    return `This action returns all channels`;
  }

  findOne(id: number) {
    return `This action returns a #${id} channel`;
  }

  update(id: number, updateChannelDto: UpdateChannelDto) {
    return `This action updates a #${id} channel`;
  }

  remove(id: number) {
    return `This action removes a #${id} channel`;
  }
}
