import { Test, TestingModule } from '@nestjs/testing';
import { FinancerDetailService } from './financer-detail.service';

describe('FinancerDetailService', () => {
  let service: FinancerDetailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FinancerDetailService],
    }).compile();

    service = module.get<FinancerDetailService>(FinancerDetailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
