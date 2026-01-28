import { Prop, Schema } from '@nestjs/mongoose';
import { CoalGrade, CoalType, CoalSize } from '../entities/outward.entity';

@Schema({ _id: false })
export class MaterialBilling {
  @Prop({ enum: CoalGrade, required: true })
  grade: CoalGrade;

  @Prop({ enum: CoalType, required: true })
  type: CoalType;

  @Prop({ enum: CoalSize, required: true })
  size: CoalSize;

  @Prop({ required: true })
  quantityMT: number;

  @Prop({ required: true })
  cashAmount: number;

  @Prop({ required: true })
  billingTotalAmount: number;

  @Prop({ required: true })
  tax: number;
}
