import { Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = UserAuth & Document;
export enum Role {
  ADMIN = 'admin',
  STAFF = 'staff',
}

export class UserAuth {
  @Prop({ required: false })
  avatar: string;

  @Prop({ required: false })
  displayName: string;

  @Prop({ required: true, unique: true, index: true }) // 🔍 Unique Email Index
  email: string;

  @Prop({ required: false })
  password: string;

  @Prop({ default: 'staff' }) // 🔍 Unique Username Inde
  role: Role = Role.STAFF;

  @Prop()
  refreshToken: string;

  @Prop({ index: true }) // 🔍 Name-Based Search
  name: string;

  @Prop({ index: false }) // 🔍 Name-Based Search
  note: string;

  @Prop() // 🔍 Contact Number Index
  contact: string;

  @Prop({ index: true }) // 🔍 Address-Based Filtering
  address: string;

  @Prop({ index: true }) // 🔍 City-Based Filtering
  city: string;

  @Prop({ index: true }) // 🔍 State-Based Filtering
  state: string;

  @Prop({ index: true }) // 🔍 Country-Based Filtering
  country: string;

  @Prop() // 🔍 Pin Code-Based Filtering
  pinCode: string;

  @Prop({ type: String, default: 'active', index: true }) // 🔍 Status-Based Filtering
  status: string;

  @Prop()
  otp?: string;

  @Prop()
  otpExpiresAt?: Date;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}

export const UserAuthSchema = SchemaFactory.createForClass(UserAuth);
