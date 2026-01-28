import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Labour extends Document {
  @Prop({ required: true })
  labourAgentName: string;

  @Prop({ required: true })
  agentPhone: string;

  @Prop({ required: true })
  mukhiyaName: string;

  @Prop({ required: true })
  mukhiyaPhone: string;

  @Prop({ required: true })
  village: string;

  @Prop({ required: true, min: 0 })
  totalLabour: number;

  @Prop({ required: true })
  checkIn: Date;

  // @Prop()
  // checkOut: Date;

  @Prop({ required: true, min: 0 })
  ratePerLabour: number;

  @Prop({ min: 0 })
  totalWages?: number;

  @Prop({ min: 0 })
  transportFee: number;

  @Prop({ type: [String], default: [] })
  documents: string[];
}

export const LabourSchema = SchemaFactory.createForClass(Labour);
