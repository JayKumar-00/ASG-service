import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongooseDocument, Types } from 'mongoose';

export enum VehicleSize {
  SMALL = 'SMALL',
  LARGE = 'LARGE',
}
@Schema({ timestamps: true })
export class InwardEntry extends MongooseDocument {
  // Vehicle
  @Prop({ required: true })
  vehicleNumber: string;

  @Prop({ required: true })
  tokenNumber: string;

  @Prop({
    enum: VehicleSize,
    required: function () {
      return this.inwardType === 'GLOBAL';
    },
  })
  vehicleSize: VehicleSize;

  // Supplier
  @Prop({ required: true })
  supplierName: string;

  @Prop({ required: true })
  supplier: string; // COLLIARY || PARTY

  @Prop({
    required: function () {
      return this.inwardType === 'GLOBAL';
    },
  })
  doNumber: string;

  @Prop({
    required: function () {
      return this.inwardType === 'GLOBAL';
    },
  })
  munshiana: string;

  @Prop()
  note?: string;

  // Inward date & time
  @Prop({ required: true })
  inwardDateTime: Date;

  // Coal Classification
  @Prop({ required: true })
  coalGrade: string; // E, F, B

  @Prop({ required: true })
  coalType: string; // ROM, Steam, Boulders, Rejected

  @Prop({ required: true })
  coalSize: string; // DOM → 20-50, 50-80 etc.

  // Area Allocation
  @Prop({ required: true })
  area: string; // A, B, C, D, E, F, G

  // Weight Details (Weighbridge)
  @Prop({ required: true })
  grossWeight: number;

  @Prop({ required: true })
  tareWeight: number;

  @Prop({ required: true })
  netWeight: number; // auto-calculated

  @Prop({
    required: function () {
      return this.inwardType === 'GLOBAL';
    },
  })
  overloadingWeight: string;

  @Prop({
    required: function () {
      return this.inwardType === 'GLOBAL';
    },
  })
  overloadingRate: string;

  @Prop({
    required: function () {
      return this.inwardType === 'GLOBAL';
    },
  })
  overloadingAmount: string; // auto-calculated

  @Prop({
    required: function () {
      return this.inwardType === 'GLOBAL';
    },
  })
  rstNumber: string;

  // Documents (Bills)
  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ type: [String], default: [] })
  documents: string[];

  @Prop({
    type: String,
    enum: ['LOCAL', 'GLOBAL'],
    required: true,
  })
  inwardType: string;

  // Audit
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const InwardEntrySchema = SchemaFactory.createForClass(InwardEntry);
