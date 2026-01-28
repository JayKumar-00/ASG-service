import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsNumber,
  IsArray,
  IsOptional,
} from 'class-validator';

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

export enum Supplier {
  COLLIARY = 'COLLIARY',
  PARTY = 'PARTY',
}

export enum VehicleSize {
  SMALL = 'SMALL',
  LARGE = 'LARGE',
}

export class CreateInwardDto {
  @ApiProperty({
    example: 'OD14AB1234',
    description: 'Vehicle number carrying coal',
  })
  @IsString()
  @IsNotEmpty()
  vehicleNumber: string;

  @ApiProperty({
    example: '12345678',
    description: 'Token Number',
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
    example: 'ABC Coal Suppliers',
    description: 'Name of the coal supplier',
  })
  @IsString()
  @IsNotEmpty()
  supplierName: string;
  @ApiProperty({
    example: 'COLLIARY || PARTY',
    description: 'Type of coal supplier',
  })
  @IsString()
  @IsNotEmpty()
  supplier: Supplier;
  @ApiProperty({
    example: 'Predefined',
    description: '500',
  })
  @IsString()
  @IsNotEmpty()
  doNumber: string;

  @ApiProperty({
    example: '500',
    description: 'Predefined',
  })
  @IsString()
  @IsNotEmpty()
  munshiana: string;

  @IsString()
  @IsOptional()
  note?: string;

  @ApiProperty({
    example: '2026-01-12T10:30:00Z',
    description: 'Date and time of inward coal entry',
  })
  @IsDateString()
  inwardDateTime: string;

  // Coal Classification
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

  // Weight Details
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

  // Optional – calculated in service
  @ApiPropertyOptional({
    example: 17000,
    description: 'Net coal weight (gross - tare)',
  })
  @IsOptional()
  @IsNumber()
  netWeight?: number;
  @ApiPropertyOptional({
    example: 10000,
    description: 'Overload weight',
  })
  @IsNumber()
  overloadingWeight: number;
  @ApiPropertyOptional({
    example: 1000,
    description: 'Overloading rate per weight',
  })
  @IsNumber()
  overloadingRate: number;
  @ApiPropertyOptional({
    example: 9000,
    description: 'Net overloadAmounr (overloadingWeight * overloadingRate)',
  })
  @IsOptional()
  @IsNumber()
  overloadingAmount?: number;

  // Documents (IDs after upload)
  @ApiPropertyOptional({
    example: ['doc123', 'doc456'],
    description: 'Uploaded images  (e.g. weighbridge slips)',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @ApiPropertyOptional({
    example: ['doc123', 'doc456'],
    description: 'Uploaded documents (e.g. weighbridge slips)',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  documents?: string[];
}
