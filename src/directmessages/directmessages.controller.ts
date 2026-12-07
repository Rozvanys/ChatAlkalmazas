import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DirectmessagesService } from './directmessages.service.js';
import { CreateDirectmessageDto } from './dto/create-directmessage.dto.js';
import { UpdateDirectmessageDto } from './dto/update-directmessage.dto.js';

@Controller('directmessages')
export class DirectmessagesController {
  constructor(private readonly directmessagesService: DirectmessagesService) {}

  @Post()
  create(@Body() createDirectmessageDto: CreateDirectmessageDto) {
    return this.directmessagesService.create(createDirectmessageDto);
  }

  @Get()
  findAll() {
    return this.directmessagesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.directmessagesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDirectmessageDto: UpdateDirectmessageDto) {
    return this.directmessagesService.update(+id, updateDirectmessageDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.directmessagesService.remove(+id);
  }
}
