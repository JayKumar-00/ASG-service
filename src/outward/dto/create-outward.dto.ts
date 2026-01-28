import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsNumber,
  IsArray,
  IsOptional,
} from 'class-validator';
import { BillingBreakdown } from '../entities/billing-breakdown.schema';
import { MaterialBilling } from '../entities/material-billing.schema';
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

export class CreateOutwardDto {
  @ApiProperty({
    example: 'OD14AB1234',
    description: 'Vehicle number carrying coal',
  })
  @IsString()
  @IsNotEmpty()
  vehicleNumber: string;

  @ApiProperty({
    example: 'Customer Name',
    description: 'Name of the coal buyer',
  })
  @IsString()
  @IsNotEmpty()
  customerName: string;

  @ApiProperty({
    example: '12345678',
    description: 'Token Number manual',
  })
  @IsString()
  @IsNotEmpty()
  tokenNumber: string;

  @ApiProperty({
    example: 'SMALL | LARGE',
    description: 'Vehcile Size',
  })
  @IsString()
  @IsNotEmpty()
  vehicleSize: VehicleSize;

  @ApiProperty({
    example: '350',
    description: 'Munshiana',
  })
  @IsString()
  @IsNotEmpty()
  munshiana: string;

  @ApiProperty({
    example: 'Munshiana',
    description: 'note (optional)',
  })
  @IsString()
  @IsNotEmpty()
  note?: string;

  @ApiProperty({
    example: 'destindation name',
    description: 'Name of the destination to deliver the coal',
  })
  @IsString()
  @IsNotEmpty()
  destination: string;

  @ApiProperty({
    example: '7000',
    description: 'transportation fee',
  })
  @IsString()
  @IsNotEmpty()
  transportingFee: string;

  @ApiProperty({
    example: '2000',
    description: 'advance fee to deliver the coal to destination',
  })
  @IsString()
  @IsNotEmpty()
  advanceFee: string;

  @ApiProperty({
    example: 'ASG driver',
    description: 'Driver name',
  })
  @IsString()
  @IsNotEmpty()
  driverName: string;

  @ApiProperty({
    example: '9898985875',
    description: 'Driver contact no.',
  })
  @IsString()
  @IsNotEmpty()
  driverContact: string;

  // Coal classification
  @ApiProperty({
    example: 'B || E || F',
    description: 'Coal grade as per classification',
  })
  @IsString()
  coalGrade: CoalGrade;

  @ApiProperty({
    example: 'ROM || STEAM || BOULDERS || REJECTED',
    description: 'Coal types as per classification',
  })
  @IsString()
  coalType: CoalType;

  @ApiProperty({
    example: '0-10 || 10-20 -- 80-175',
    description: 'Coal size as per classification',
  })
  @IsString()
  coalSize: CoalSize;

  // Area
  @ApiProperty({
    example: 'A || B || C || D || E || F || G',
    description: 'Area where coal is unloaded',
  })
  @IsString()
  area: string;

  // Weighbridge
  @ApiProperty({
    example: 25000,
    description: 'Gross weight of vehicle in kilograms',
  })
  @IsNumber()
  grossWeight: number;

  @ApiProperty({
    example: 8000,
    description: 'Tare weight of empty vehicle in kilograms',
  })
  @IsNumber()
  tareWeight: number;

  // Dispatch
  @ApiProperty({
    example: '2026-01-12T10:30:00Z',
    description: 'Date and time of outward coal dispatch',
  })
  @IsDateString()
  dispatchDateTime: string;

  @ApiProperty({
    example: '18%',
    description: 'GST',
  })
  gst: number;

  @ApiProperty({
    example: '15000',
    description: 'Billing rate',
  })
  billingRate: string;

  @ApiProperty({
    example: '20000',
    description: 'Billing rate',
  })
  actualRate: string;

  @ApiProperty({
    example: '15000',
    description:
      'Billing rate + Actual rate, then their 1% is TCS, which is always 1%',
  })
  tcsRate: number;

  // Documents
  @ApiProperty({
    example: ['Labour_123', 'Labour_456'],
    description: 'Array of labour Ids',
    type: [String],
  })
  @IsArray()
  labourIds: string[];

  @ApiProperty({
    example: ['saftey first'],
    description: 'special instuctions',
    type: String,
  })
  @IsOptional()
  instructions?: string;

  @ApiProperty({
    example: '5000',
    description: 'payment in parts',
    type: BillingBreakdown,
  })
  @IsOptional()
  halfBilling?: BillingBreakdown;

  @ApiProperty({
    example: '5000',
    description:
      'Double billing - Like, you pay for 25MT and then you pay for other remaining part',
    type: BillingBreakdown,
  })
  @IsOptional()
  halfWeightBilling?: BillingBreakdown;

  @ApiProperty({
    example: 'B || E || F',
    description: 'Coal grade as per classification',
  })
  @IsOptional()
  @IsString()
  differentMaterial?: MaterialBilling[];

  @ApiPropertyOptional({
    example: ['doc123', 'doc456'],
    description: 'Uploaded images (e.g. weighbridge slips)',
    type: String,
  })
  @IsOptional()
  @IsArray()
  images?: string[];

  @ApiPropertyOptional({
    example: ['doc123', 'doc456'],
    description: 'Uploaded document (e.g. weighbridge slips)',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  documents?: string[];
}
