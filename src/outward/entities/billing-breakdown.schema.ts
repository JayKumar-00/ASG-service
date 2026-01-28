import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false }) // no separate _id
export class BillingBreakdown {
  @Prop({ required: true })
  cashAmount: number;

  @Prop({ required: true })
  billingTotalAmount: number;

  @Prop({ required: true })
  tax: number;
}
