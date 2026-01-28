import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongooseDocument, Types } from 'mongoose';
import { MaterialBilling } from './material-billing.schema';
import { BillingBreakdown } from './billing-breakdown.schema';
// export enum StockArea {
//   A = 'A',
//   B = 'B',
//   C = 'C',
//   D = 'D',
//   E = 'E',
//   F = 'F',
//   G = 'G',
// }

export enum CoalGrade {
  E = 'E',
  F = 'F',
  B = 'B',
}

export enum CoalType {
  ROM = 'ROM',
  STEAM = 'STEAM',
  BOULDERS = 'BOULDERS',
  REJECTED = 'REJECTED',
}

export enum CoalSize {
  '0-10' = '0-10',
  '10-20' = '10-20',
  '20-50' = '20-50',
  '50-80' = '50-80',
  '80-175' = '80-175',
}

export enum VehicleSize {
  SMALL = 'SMALL',
  LARGE = 'LARGE',
}
@Schema({ timestamps: true })
export class OutwardEntry extends MongooseDocument {
  @Prop({ required: true })
  vehicleNumber: string;

  @Prop({ required: true })
  customerName: string;

  @Prop({ required: true })
  tokenNumber: string;

  @Prop({ enum: VehicleSize, required: true })
  vehicleSize: VehicleSize;

  @Prop({ required: true })
  munshiana: string;

  @Prop({ required: false })
  note?: string;

  @Prop({
    required: function () {
      return this.outwardType === 'GLOBAL';
    },
  })
  destination: string;

  @Prop({
    required: function () {
      return this.outwardType === 'GLOBAL';
    },
  })
  transportingFee: string;

  @Prop({
    required: function () {
      return this.outwardType === 'GLOBAL';
    },
  })
  advanceFee: string;

  @Prop({
    required: function () {
      return this.outwardType === 'GLOBAL';
    },
  })
  driverName: string;

  @Prop({
    required: function () {
      return this.outwardType === 'GLOBAL';
    },
  })
  driverContact: string;

  // Coal classification
  @Prop({ enum: CoalGrade, required: true })
  coalGrade: CoalGrade; // E, F, B

  @Prop({ enum: CoalType, required: true })
  coalType: CoalType; // ROM, Steam, Boulders, Rejected

  @Prop({ enum: CoalSize, required: true })
  coalSize: CoalSize; // DOM → 20-50, 50-80 etc.

  // Area Allocation
  @Prop({ required: true })
  area: string; // A, B, C, D, E, F, G

  @Prop({ required: true })
  grossWeight: number;

  @Prop({ required: true })
  tareWeight: number;

  @Prop({ required: true })
  netWeight: number;

  @Prop({ type: Date, required: true })
  dispatchDateTime: Date;

  @Prop({ required: true })
  gst: number;

  @Prop({ required: true })
  billingRate: string;

  @Prop({ required: true })
  actualRate: string;

  @Prop({ required: true })
  tcsRate: number;

  @Prop({ type: [String], default: [], required: true })
  labourIds: string[];

  @Prop({ required: false })
  instructions?: string;

  @Prop({ type: BillingBreakdown, required: false })
  halfBilling?: BillingBreakdown;

  @Prop({ type: BillingBreakdown, required: false })
  halfWeightBilling?: BillingBreakdown;

  @Prop({ type: [MaterialBilling], default: [], required: false })
  differentMaterial?: MaterialBilling[];

  // Documents (optional – reuse document module)
  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ type: [String], default: [] })
  documents: string[];

  @Prop({
    type: String,
    enum: ['LOCAL', 'GLOBAL'],
    required: true,
  })
  outwardType: string;

  // Audit
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const OutwardEntrySchema = SchemaFactory.createForClass(OutwardEntry);

/* Body to test
{
  "vehicleNumber": "OD09AB4567",
  "customerName": "JSW Steel",
  "tokenNumber": "TK-009",
  "vehicleSize": "LARGE",
  "munshiana": "Ramesh",
  "coalGrade": "E",
  "coalType": "STEAM",
  "coalSize": "20-50",
  "area": "C",
  "grossWeight": 40,
  "tareWeight": 10,
  "netWeight": 30,
  "dispatchDateTime": "2026-01-12T12:00:00.000Z",
  "gst": 18,
  "billingRate": "5200",
  "actualRate": "5000",
  "tcsRate": 1,
  "labourIds": ["65ab12...", "65ab34..."],
  "outwardType": "LOCAL",
  "createdBy": "6961f154020d7c115920c603",

  "halfBilling": {
    "cashAmount": 10000,
    "billingTotalAmount": 12000,
    "tax": 2000
  },

  "halfWeightBilling": {
    "cashAmount": 8000,
    "billingTotalAmount": 9500,
    "tax": 1500
  },

  "differentMaterials": [
    {
      "grade": "F",
      "type": "ROM",
      "size": "10-20",
      "quantityMT": 5,
      "cashAmount": 6000,
      "billingTotalAmount": 7200,
      "tax": 1200
    },
    {
      "grade": "B",
      "type": "STEAM",
      "size": "50-80",
      "quantityMT": 3,
      "cashAmount": 5000,
      "billingTotalAmount": 5900,
      "tax": 900
    }
  ]
}
*/