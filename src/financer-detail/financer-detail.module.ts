import { Module } from '@nestjs/common';
import { FinancerDetailService } from './financer-detail.service';
import { FinancerDetailController } from './financer-detail.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  FinancerDetail,
  FinancerDetailSchema,
} from './entities/financer-detail.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FinancerDetail.name, schema: FinancerDetailSchema },
    ]),
  ],
  controllers: [FinancerDetailController],
  providers: [FinancerDetailService],
})
export class FinancerDetailModule {}
