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
import { FinancerDetailService } from './financer-detail.service';
import { CreateFinancerDetailDto } from './dto/create-financer-detail.dto';
import { UpdateFinancerDetailDto } from './dto/update-financer-detail.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Financer Detail')
@Controller('financer-detail')
export class FinancerDetailController {
  constructor(private readonly financerService: FinancerDetailService) {}

  // CREATE
  @Post('create')
  @ApiOperation({
    summary: 'Create financer detail',
    description: 'Creates a financer detail entry with interest calculation',
  })
  @ApiBody({ type: CreateFinancerDetailDto })
  @ApiResponse({
    status: 201,
    description: 'Financer detail created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data',
  })
  create(@Body() dto: CreateFinancerDetailDto) {
    return this.financerService.create(dto);
  }

  // GET ALL
  @Get('all')
  @ApiOperation({
    summary: 'Get all financer details',
  })
  @ApiResponse({
    status: 200,
    description: 'List of financer details',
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
  getAll(@Query('page') page = '1', @Query('limit') limit = '10') {
    return this.financerService.getAll(+page, +limit);
  }

  // GET BY ID
  @Get(':id')
  @ApiOperation({
    summary: 'Get financer detail by ID',
  })
  @ApiParam({
    name: 'id',
    description: 'Financer detail MongoDB ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Financer detail fetched successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Financer detail not found',
  })
  getById(@Param('id') id: string) {
    return this.financerService.getById(id);
  }

  // UPDATE
  @Patch('update/:id')
  @ApiOperation({
    summary: 'Update financer detail',
    description:
      'Updates financer detail and recalculates total amount if needed',
  })
  @ApiParam({
    name: 'id',
    description: 'Financer detail MongoDB ID',
  })
  @ApiBody({ type: UpdateFinancerDetailDto })
  @ApiResponse({
    status: 200,
    description: 'Financer detail updated successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Financer detail not found',
  })
  updateDetail(@Param('id') id: string, @Body() dto: UpdateFinancerDetailDto) {
    return this.financerService.updateDetail(id, dto);
  }
}
