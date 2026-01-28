import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class DoReport extends Document {
  @Prop({ required: true })
  doNumber: string;

  @Prop({ required: true })
  supplier: string; // COLLIARY || PARTY

  @Prop({ required: true })
  volume: string;

  @Prop({ required: true })
  rate: string; // (with GST or without GST)

  @Prop({ required: true })
  financerName: string;

  @Prop({ required: true })
  financerOrganization: string;

  @Prop({ required: true })
  financerCost: string; // rate * perDays

  @Prop({ required: true })
  issueDate: Date;

  @Prop({ required: true })
  expiryDate: Date;

  @Prop({ required: true })
  lifterName: string;

  @Prop({ required: true })
  lifterCharges: string;

  @Prop({ required: true })
  transportCharges: string;

  @Prop({ required: true })
  liftedQty: string;

  @Prop({ required: true })
  liftedVehicleCount: string;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const DoReportSchema = SchemaFactory.createForClass(DoReport);
