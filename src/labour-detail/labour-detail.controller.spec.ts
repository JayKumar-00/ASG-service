import { Test, TestingModule } from '@nestjs/testing';
import { LabourDetailController } from './labour-detail.controller';
import { LabourDetailService } from './labour-detail.service';

describe('LabourDetailController', () => {
  let controller: LabourDetailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LabourDetailController],
      providers: [LabourDetailService],
    }).compile();

    controller = module.get<LabourDetailController>(LabourDetailController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
