import { Test, TestingModule } from '@nestjs/testing';
import { DoReportService } from './do-report.service';

describe('DoReportService', () => {
  let service: DoReportService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DoReportService],
    }).compile();

    service = module.get<DoReportService>(DoReportService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
