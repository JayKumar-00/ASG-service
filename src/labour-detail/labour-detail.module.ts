import { Module } from '@nestjs/common';
import { LabourDetailService } from './labour-detail.service';
import { LabourDetailController } from './labour-detail.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Labour, LabourSchema } from './entities/labour-detail.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Labour.name, schema: LabourSchema }]),
  ],
  controllers: [LabourDetailController],
  providers: [LabourDetailService],
})
export class LabourDetailModule {}
