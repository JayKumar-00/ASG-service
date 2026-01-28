import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { PaymentMode } from '../../auth/payments/payment-mode.enum';

@Schema({ timestamps: true })
export class FinancerDetail extends Document {
  @Prop({ required: true, trim: true })
  financerName: string;

  @Prop({ required: true, trim: true })
  financerOrganizationName: string;

  @Prop({ required: true })
  amountReceived: number;

  @Prop({ required: true })
  interestRatePerDay: number;

  @Prop()
  totalAmount?: number;

  @Prop({ required: true })
  receivedDate: Date;

  @Prop({ required: true })
  returnDate: Date;

  @Prop({
    required: true,
    enum: PaymentMode,
  })
  paymentMode: PaymentMode;

  @Prop()
  note?: string;

  @Prop({ type: [String], default: [] })
  documents: string[];
}

export const FinancerDetailSchema =
  SchemaFactory.createForClass(FinancerDetail);
