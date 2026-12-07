import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { UpdateMessageDto } from './dto/update-message.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MessagesService {
  constructor(private readonly db: PrismaService){}
  like(msgdId: number, userId: number) {
    return this.db.message.update({
      data: {
        likedByUsers: {
          connect: { id: userId }
        }
      },
      where: { id: msgdId }
    })
  }
  unLike(msgdId: number, userId: number) {
    return this.db.message.update({
      data: {
        unLikedByUsers: {
          disconnect: { id: userId }
        }
      },
      where: { id: msgdId }
    })
  }
  create(createMessageDto: CreateMessageDto) {
    return 'This action adds a new message';
  }

  findAll() {
    return `This action returns all messages`;
  }

  findOne(id: number) {
    return `This action returns a #${id} message`;
  }

  update(id: number, updateMessageDto: UpdateMessageDto) {
    return `This action updates a #${id} message`;
  }

  remove(id: number) {
    return `This action removes a #${id} message`;
  }
}
