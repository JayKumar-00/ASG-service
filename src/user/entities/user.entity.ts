import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Permission } from '../../auth/permissions/permissions.enum';
import { Role } from 'src/auth/roles/roles.enum';
// import { UserStatus } from '../enums/user-status.enum';

export type UserDocument = User & Document;

// export enum Role {
//   ADMIN = 'admin',
//   OPERATOR = 'operator',
//   SUPERVISOR = 'supervisor',
//   ACCOUNTS = 'accounts',
// }

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

@Schema({ timestamps: true })
export class User extends Document {
  //   @Prop({ required: true })
  //   organizationName: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ required: true })
  mobileNumber: string;

  @Prop({ required: true })
  password: string;

  @Prop({ type: String, enum: Role, required: true })
  role: Role;

  @Prop({
    type: String,
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  status: UserStatus;

  @Prop()
  department?: string; // e.g. Operations, Accounts

  // ===== Chat & Presence =====
  @Prop({ default: false })
  isOnline: boolean;

  @Prop()
  lastSeen?: Date;

  @Prop({ default: false })
  isTyping: boolean;

  // ===== Permissions (optional fine-grain control) =====
  @Prop({
    type: [String],
    enum: Permission,
    default: [],
  })
  permissions: Permission[];

  // ===== Audit & Security =====
  @Prop()
  lastLoginAt?: Date;

  @Prop()
  createdBy?: string; // admin userId

  @Prop({ default: false })
  isDeleted: boolean; // soft delete
  @Prop()
  accessToken?: string;
  @Prop()
  refreshToken?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
