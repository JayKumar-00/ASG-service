import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MapService } from './map.service';
import { CreateMapDto } from './dto/create-map.dto';
import { UpdateMapDto } from './dto/update-map.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Map')
@Controller('map')
export class MapController {
  constructor(private readonly mapService: MapService) {}

  @Post('create')
  @ApiOperation({ summary: 'Create a new map layout' })
  @ApiBody({ type: CreateMapDto })
  @ApiResponse({ status: 201, description: 'Map created successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  create(@Body() dto: CreateMapDto) {
    return this.mapService.create(dto);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all maps' })
  @ApiResponse({ status: 200, description: 'Maps fetched successfully' })
  findAll() {
    return this.mapService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get map by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Map ID',
  })
  @ApiResponse({ status: 200, description: 'Map found' })
  @ApiResponse({ status: 404, description: 'Map not found' })
  findById(@Param('id') id: string) {
    return this.mapService.findById(id);
  }

  @Patch('update/:id')
  @ApiOperation({ summary: 'Update map by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Map ID',
  })
  @ApiBody({ type: UpdateMapDto })
  @ApiResponse({ status: 200, description: 'Map updated successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  update(@Param('id') id: string, @Body() dto: UpdateMapDto) {
    return this.mapService.update(id, dto);
  }

  @Delete('delete/:id')
  @ApiOperation({ summary: 'Delete map by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Map ID',
  })
  @ApiResponse({ status: 200, description: 'Map deleted successfully' })
  @ApiResponse({ status: 404, description: 'Map not found' })
  delete(@Param('id') id: string) {
    return this.mapService.delete(id);
  }
}
