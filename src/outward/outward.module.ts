import { Module } from '@nestjs/common';
import { OutwardService } from './outward.service';
import { OutwardController } from './outward.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { OutwardEntry } from './entities/outward.entity';
import { OutwardEntrySchema } from 'src/outward/entities/outward.entity';
import { InventoryModule } from 'src/inventory/inventory.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: OutwardEntry.name, schema: OutwardEntrySchema },
    ]),
    InventoryModule,
  ],
  controllers: [OutwardController],
  providers: [OutwardService],
})
export class OutwardModule {}
