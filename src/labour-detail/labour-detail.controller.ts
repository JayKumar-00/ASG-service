import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { LabourDetailService } from './labour-detail.service';
import { CreateLabourDto } from './dto/create-labour-detail.dto';
import { UpdateLabourDetailDto } from './dto/update-labour-detail.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Labour Detail')
@Controller('labour-detail')
export class LabourDetailController {
  constructor(private readonly labourDetailService: LabourDetailService) {}

  @Post('create')
  @ApiOperation({
    summary: 'Create labour entry',
    description:
      'Creates a labour record and automatically calculates total wages if not provided',
  })
  @ApiBody({ type: CreateLabourDto })
  @ApiResponse({
    status: 201,
    description: 'Labour entry created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid labour input data',
  })
  async create(@Body() dto: CreateLabourDto) {
    console.log('data', dto);
    return {
      message: 'Labour entry created successfully',
      data: await this.labourDetailService.create(dto),
    };
  }

  // ✅ GET ALL LABOUR
  @Get('all')
  @ApiOperation({
    summary: 'Get all labour records',
  })
  @ApiResponse({
    status: 200,
    description: 'Labour records fetched successfully',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    example: 1,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    example: 10,
    description: 'Number of records per page (default: 10)',
  })
  async getAll(@Query('page') page = '1', @Query('limit') limit = '10') {
    return {
      message: 'Labour records fetched successfully',
      data: await this.labourDetailService.findAll(+page, +limit),
    };
  }

  // ✅ GET LABOUR BY ID
  @Get(':id')
  @ApiOperation({
    summary: 'Get labour record by ID',
  })
  @ApiParam({
    name: 'id',
    description: 'Labour MongoDB ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Labour record fetched successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Labour record not found',
  })
  async getById(@Param('id') id: string) {
    return {
      message: 'Labour record fetched successfully',
      data: await this.labourDetailService.findById(id),
    };
  }

  @Delete('delete/:id')
  @ApiOperation({
    summary: 'Get labour record by ID',
  })
  @ApiParam({
    name: 'id',
    description: 'Labour MongoDB ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Labour record fetched successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Labour record not found',
  })
  remove(@Param('id') id: string) {
    return this.labourDetailService.remove(id);
  }
}
