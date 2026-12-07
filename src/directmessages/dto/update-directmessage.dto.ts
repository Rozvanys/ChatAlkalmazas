import { PartialType } from '@nestjs/mapped-types';
import { CreateDirectmessageDto } from './create-directmessage.dto.js';

export class UpdateDirectmessageDto extends PartialType(CreateDirectmessageDto) {}
