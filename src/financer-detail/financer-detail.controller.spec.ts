import { Test, TestingModule } from '@nestjs/testing';
import { FinancerDetailController } from './financer-detail.controller';
import { FinancerDetailService } from './financer-detail.service';

describe('FinancerDetailController', () => {
  let controller: FinancerDetailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FinancerDetailController],
      providers: [FinancerDetailService],
    }).compile();

    controller = module.get<FinancerDetailController>(FinancerDetailController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
