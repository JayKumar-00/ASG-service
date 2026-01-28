import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type InventoryDocument = Inventory & Document;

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

@Schema({ timestamps: true })
export class Inventory {
  @Prop({ required: true })
  area: string;

  @Prop({ enum: CoalGrade, required: true })
  grade: CoalGrade;

  @Prop({ enum: CoalType, required: true })
  type: CoalType;

  @Prop({ enum: CoalSize, required: true })
  size: CoalSize;

  @Prop({ required: true, min: 0 })
  quantityMT: number; // Metric Tons

  @Prop({ default: false })
  isDeleted: boolean;
}

export const InventorySchema = SchemaFactory.createForClass(Inventory);

/**
 * Ensure uniqueness:
 * Area + Grade + Type + Size = unique stock bucket
 */
InventorySchema.index(
  { area: 1, grade: 1, type: 1, size: 1 },
  { unique: true },
);
