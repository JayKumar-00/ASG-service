import {
  IsString,
  IsNumber,
  IsOptional,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsArray,
} from 'class-validator';
import { PaymentMode } from '../../auth/payments/payment-mode.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFinancerDetailDto {
  @ApiProperty({
    example: 'User Name',
    description: 'financer Name',
  })
  @IsString()
  @IsNotEmpty()
  financerName: string;

  @ApiProperty({
    example: 'Bank of India',
    description: 'Financer Organization Name',
  })
  @IsString()
  @IsNotEmpty()
  financerOrganizationName: string;

  @ApiProperty({
    example: '20000',
    description: 'Amount received',
  })
  @IsNumber()
  amountReceived: number;

  @ApiProperty({
    example: '200',
    description: 'Interest Rate Per Day',
  })
  @IsNumber()
  interestRatePerDay: number;

  @ApiProperty({
    example: '4000000',
    description: 'Total Amount',
  })
  @IsOptional()
  @IsNumber()
  totalAmount?: number;

  @ApiProperty({
    example: '2026-01-12T10:30:00Z',
    description: 'Received Date',
  })
  @IsDateString()
  receivedDate: string;

  @ApiProperty({
    example: '2026-01-12T10:30:00Z',
    description: 'Return Date',
  })
  @IsDateString()
  returnDate: string;

  @ApiProperty({
    example: 'CASH | UPI | BANK_TRANSFER | CHEQUE | OTHER',
    description: 'finnancer Name',
  })
  @IsEnum(PaymentMode)
  paymentMode: PaymentMode;

  @ApiProperty({
    example: 'Secure Transaction',
    description: 'Notes',
  })
  @IsOptional()
  @IsString()
  note?: string;

  @ApiProperty({
    example: ['data.pdf', 'data1.docx'],
    description: 'Upload Finanacer documents',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  documents?: string[];
}
