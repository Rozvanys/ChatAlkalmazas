import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { UpdateMessageDto } from './dto/update-message.dto.js';
import { LikeDto } from './dto/Like.Dto.js';
import { UnLikeDto } from './dto/unlike.dto.js';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  create(@Body() createMessageDto: CreateMessageDto) {
    return this.messagesService.create(createMessageDto);
  }

  @Get()
  findAll() {
    return this.messagesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.messagesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMessageDto: UpdateMessageDto) {
    return this.messagesService.update(+id, updateMessageDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.messagesService.remove(+id);
  }
  @Post(':id/like')
  like(@Param('id') id: string, @Body() body: LikeDto){
    return this.messagesService.like(
      Number(id),
      body.userId
    )
  }
  @Post(':id/unlike')
  unlike(@Param('id') id: string, @Body() body: UnLikeDto){
    return this.messagesService.unLike(
      Number(id),
      body.userId
    )
  }
}
