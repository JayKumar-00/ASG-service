import { Test, TestingModule } from '@nestjs/testing';
import { LabourDetailService } from './labour-detail.service';

describe('LabourDetailService', () => {
  let service: LabourDetailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LabourDetailService],
    }).compile();

    service = module.get<LabourDetailService>(LabourDetailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
