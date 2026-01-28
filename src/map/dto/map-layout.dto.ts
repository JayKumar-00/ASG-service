import { IsArray, ValidateNested } from 'class-validator';
import { AreaDto } from './area.dto';
import { PointDto } from './point.dto';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class MapLayoutDto {
  @ApiProperty({
    type: [PointDto],
    description: 'Boundary points of the map',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PointDto)
  boundary: PointDto[];

  @ApiProperty({
    type: [AreaDto],
    description: 'Defined areas inside the map',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AreaDto)
  areas: AreaDto[];
}
