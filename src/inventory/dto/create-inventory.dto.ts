import { IsEnum, IsNumber, Min } from 'class-validator';
import { CoalGrade, CoalType, CoalSize } from '../entities/inventory.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInventoryDto {
  @ApiProperty({
    example: 'A || B || C || D || E || F || G',
    description: 'Area where coal is unloaded',
  })
  area: string;

  @ApiProperty({
    example: 'B || E || F',
    description: 'Coal grade as per classification',
  })
  @IsEnum(CoalGrade)
  grade: CoalGrade;

  @ApiProperty({
    example: 'ROM || STEAM || BOULDERS || REJECTED',
    description: 'Coal types as per classification',
  })
  @IsEnum(CoalType)
  type: CoalType;

  @ApiProperty({
    example: '0-10 || 10-20 -- 80-175',
    description: 'Coal size as per classification',
  })
  @IsEnum(CoalSize)
  size: CoalSize;

  @ApiProperty({
    example: 120.5,
    description: 'Quantity to adjust in Metric Tons (MT)',
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  quantityMT: number;
}
