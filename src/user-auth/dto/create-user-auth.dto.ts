import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsStrongPassword,
} from 'class-validator';
export enum UserPlan {
  FREE = 'free',
  PAID = 'paid',
}
export class CreateUserAuthDto {
  @ApiProperty({
    example: 'Admin Doe',
    description: 'Full name of the user',
  })
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Admin Doe' })
  name: string;
  @ApiProperty({
    example: 'admin@ezform.com',
    description: 'User email address (used for login)',
  })
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'admin@ezform.com' })
  email: string;
  @ApiProperty({
    example: 9895953546,
    description: 'Registered mobile number',
  })
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ example: '9895953546' })
  mobileNumber: string;
  @ApiProperty({
    example: 'Form@4455',
    description:
      'Strong password (min 8 chars, uppercase, lowercase, number, special character)',
  })
  @IsStrongPassword()
  @IsNotEmpty()
  @ApiProperty({ description: 'Strong password', example: 'Form@4455' })
  password: string;
  @ApiProperty({
    example: true,
    description: 'Whether the user account is active',
    default: true,
  })
  @IsBoolean()
  @IsNotEmpty()
  status: boolean;
  @IsNotEmpty()
  @ApiProperty({
    enum: UserPlan,
    example: UserPlan.FREE,
    description: 'Subscription plan',
    default: UserPlan.FREE,
  })
  // plan: {
  //   type: string;
  //   enum: ['free', 'paid'];
  //   default: 'free';
  // };
  @ApiProperty({
    enum: UserPlan,
    example: UserPlan.FREE,
    description: 'User subscription plan',
    default: UserPlan.FREE,
  })
  @IsEnum(UserPlan)
  plan: UserPlan;
}
