import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export enum Supplier {
  COLLIARY = 'COLLIARY',
  PARTY = 'PARTY',
}
export class CreateDoReportDto {
  @ApiProperty({
    example: '500',
    description: 'predefined',
  })
  @IsString()
  @IsNotEmpty()
  doNumber: string;

  @ApiProperty({
    example: 'COLLIARY || PARTY',
    description: 'Type of coal supplier',
  })
  @IsString()
  @IsNotEmpty()
  supplier: Supplier;

  @ApiProperty({
    example: '500',
    description: 'volume to manage',
  })
  @IsString()
  @IsNotEmpty()
  volume: string;

  @ApiProperty({
    example: '5000',
    description: 'with GST or without GST',
  })
  @IsString()
  @IsNotEmpty()
  rate: string;

  @ApiProperty({
    example: 'User Name',
    description: 'financer Name',
  })
  @IsString()
  @IsNotEmpty()
  financerName: string;

  @ApiProperty({
    example: 'Bank of India',
    description: 'Financer Organization  Name',
  })
  @IsString()
  @IsNotEmpty()
  financerOrganization: string;

  @ApiProperty({
    example: '30000',
    description: 'Financer cost i.e., rate * perDay',
  })
  @IsString()
  @IsNotEmpty()
  financerCost: string;

  @ApiProperty({
    example: '2026-01-12T10:30:00Z',
    description: 'Payment Date',
  })
  @IsString()
  @IsNotEmpty()
  @IsDateString()
  issueDate: string;

  @ApiProperty({
    example: '2026-01-12T10:30:00Z',
    description: 'Return Date',
  })
  @IsString()
  @IsNotEmpty()
  @IsDateString()
  expiryDate: string;

  @ApiProperty({
    example: '600',
    description: 'Transport charges',
  })
  @IsString()
  @IsNotEmpty()
  lifterName: string;

  @ApiProperty({
    example: '600',
    description: 'Transport charges',
  })
  @IsString()
  @IsNotEmpty()
  lifterCharges: string;

  @ApiProperty({
    example: '1000',
    description: 'Transport charges',
  })
  @IsString()
  @IsNotEmpty()
  transportCharges: string;

  @ApiProperty({
    example: '600',
    description: 'Lifted quantity',
  })
  @IsString()
  @IsNotEmpty()
  liftedQty: string;

  @ApiProperty({
    example: '600',
    description: 'Lifted vehicle count',
  })
  @IsString()
  @IsNotEmpty()
  liftedvehicleCount: string;
}
