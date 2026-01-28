import { Module } from '@nestjs/common';
import { InwardService } from './inward.service';
import { InwardController } from './inward.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { InwardEntry, InwardEntrySchema } from './entities/inward.entity';
import { InventoryModule } from 'src/inventory/inventory.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: InwardEntry.name, schema: InwardEntrySchema },
    ]),
    InventoryModule,
  ],
  controllers: [InwardController],
  providers: [InwardService],
})
export class InwardModule {}
