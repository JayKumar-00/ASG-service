import { ApiProperty } from '@nestjs/swagger';

export class PointDto {
  @ApiProperty({ example: 10 })
  x: number;

  @ApiProperty({ example: 20 })
  y: number;
}
