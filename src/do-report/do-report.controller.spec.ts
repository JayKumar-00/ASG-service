import { Test, TestingModule } from '@nestjs/testing';
import { DoReportController } from './do-report.controller';
import { DoReportService } from './do-report.service';

describe('DoReportController', () => {
  let controller: DoReportController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DoReportController],
      providers: [DoReportService],
    }).compile();

    controller = module.get<DoReportController>(DoReportController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
