import { Test, TestingModule } from '@nestjs/testing';
import { DirectmessagesController } from './directmessages.controller.js';
import { DirectmessagesService } from './directmessages.service.js';

describe('DirectmessagesController', () => {
  let controller: DirectmessagesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DirectmessagesController],
      providers: [DirectmessagesService],
    }).compile();

    controller = module.get<DirectmessagesController>(DirectmessagesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
