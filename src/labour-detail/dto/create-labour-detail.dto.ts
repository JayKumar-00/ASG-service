import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsDateString,
  IsArray,
  Min,
} from 'class-validator';

export class CreateLabourDto {
  @ApiProperty({
    example: 'Demo Agent',
    description: 'Labour Agent Name',
  })
  @IsString()
  @IsNotEmpty()
  labourAgentName: string;

  @ApiProperty({
    example: '9875642122',
    description: 'Agent phone number',
  })
  @IsString()
  @IsNotEmpty()
  agentPhone: string;

  @ApiProperty({
    example: 'Tao Singh',
    description: 'Mukhiya name',
  })
  @IsString()
  @IsNotEmpty()
  mukhiyaName: string;

  @ApiProperty({
    example: '9875642150',
    description: 'Mukhiya Phone',
  })
  @IsString()
  @IsNotEmpty()
  mukhiyaPhone: string;

  @ApiProperty({
    example: 'BSP',
    description: 'Village Name of Labours',
  })
  @IsString()
  @IsNotEmpty()
  village: string;

  @ApiProperty({
    example: '150',
    description: 'Total numbers of labours',
  })
  @IsNumber()
  @Min(0)
  totalLabour: number;

  @ApiProperty({
    example: '2026-01-12T10:30:00Z',
    description: 'Check-in Time',
  })
  @IsDateString()
  checkIn: Date;

  // @ApiProperty({
  //   example: '2026-01-12T10:30:00Z',
  //   description: 'Check-out Time',
  // })
  // @IsOptional()
  // @IsDateString()
  // checkOut?: Date;

  @ApiProperty({
    example: '400',
    description: 'Rate per labour',
  })
  @IsNumber()
  @Min(0)
  ratePerLabour: number;

  @ApiProperty({
    example: '60000',
    description: 'Total wages',
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalWages?: number;

  @ApiProperty({
    example: '2000',
    description: 'Transportation Fee',
  })
  @IsNumber()
  @Min(0)
  transportFee: number;

  @ApiProperty({
    example: ['docs1.pdf', 'data.jpg'],
    description: 'Upload documents of labour details',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  documents?: string[];
}
