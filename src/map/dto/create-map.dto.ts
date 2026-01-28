import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { MapLayoutDto } from './map-layout.dto';

export class CreateMapDto {
  @ApiProperty({
    example: 'Coal Washery Map',
    description: 'Name of map',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'https://example0011.com/maps/coal-yard.png',
    description: 'Map image URL or stored file path',
  })
  @IsString()
  @IsNotEmpty()
  imageUrl: string;

  //   @ApiProperty({
  //     description: 'Layout configuration of the map',
  //     example: {
  //       boundary: [
  //         { x: 10, y: 20 },
  //         { x: 300, y: 20 },
  //         { x: 300, y: 200 },
  //         { x: 10, y: 200 },
  //       ],
  //       areas: [
  //         {
  //           name: 'Stockyard A',
  //           areaCode: 'SY-A',
  //           points: [
  //             { x: 20, y: 30 },
  //             { x: 150, y: 30 },
  //             { x: 150, y: 120 },
  //             { x: 20, y: 120 },
  //           ],
  //         },
  //         {
  //           name: 'Stockyard B',
  //           areaCode: 'SY-B',
  //           points: [
  //             { x: 170, y: 30 },
  //             { x: 280, y: 30 },
  //             { x: 280, y: 120 },
  //             { x: 170, y: 120 },
  //           ],
  //         },
  //       ],
  //     },
  //   })
  @ApiProperty({
    description: 'Layout configuration of the map',
    type: () => MapLayoutDto,
  })
  @ValidateNested()
  @Type(() => MapLayoutDto)
  @IsNotEmpty()
  layout: {
    boundary: { x: number; y: number }[];
    areas: {
      name: string;
      areaCode: string;
      points: { x: number; y: number }[];
    }[];
  };
}
