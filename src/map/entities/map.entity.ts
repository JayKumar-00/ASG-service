import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MapDocument = Map & Document;

@Schema({ timestamps: true })
export class Map {
  @Prop({ required: true })
  name: string; // e.g. "Main Site Map"

  @Prop({ required: true })
  imageUrl: string; // Map image path or URL (DO NOT store image buffer)

  @Prop({
    type: {
      boundary: [
        {
          x: Number,
          y: Number,
        },
      ],
      areas: [
        {
          name: String,
          areaCode: String,
          points: [
            {
              x: Number,
              y: Number,
            },
          ],
        },
      ],
    },
    required: true,
  })
  layout: {
    boundary: { x: number; y: number }[];
    areas: {
      name: string;
      areaCode: string;
      points: { x: number; y: number }[];
    }[];
  };

  @Prop({ default: false })
  isDeleted: boolean;
}

export const MapSchema = SchemaFactory.createForClass(Map);
