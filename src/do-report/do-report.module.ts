import { Module } from '@nestjs/common';
import { DoReportService } from './do-report.service';
import { DoReportController } from './do-report.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DoReport, DoReportSchema } from './entities/do-report.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DoReport.name, schema: DoReportSchema },
    ]),
  ],
  controllers: [DoReportController],
  providers: [DoReportService],
})
export class DoReportModule {}
