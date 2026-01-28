import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { PointDto } from './point.dto';

export class AreaDto {
  @ApiProperty({ example: 'Stockyard A' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'SY-A' })
  @IsString()
  @IsNotEmpty()
  areaCode: string;

  @ApiProperty({
    type: [PointDto],
    description: 'Polygon points for the area',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PointDto)
  points: PointDto[];
}
