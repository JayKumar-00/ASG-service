import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { OutwardService } from './outward.service';
import { CreateOutwardDto } from './dto/create-outward.dto';
import { UpdateOutwardDto } from './dto/update-outward.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/auth/guards/permissions.guard';
import { RequirePermissions } from 'src/auth/decorators/permissions.decorator';
import { Permission } from 'src/auth/permissions/permissions.enum';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateLocalOutwardDto } from './dto/create-outward-local.dto';

@ApiTags('Outward')
@ApiBearerAuth()
@Controller('outward')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class OutwardController {
  constructor(private readonly outwardService: OutwardService) {}

  @Post('create-outward')
  @RequirePermissions(Permission.OUTWARD_CREATE)
  @ApiOperation({ summary: 'Create an outward coal dispatch entry' })
  @ApiBody({ type: CreateOutwardDto })
  @ApiResponse({
    status: 201,
    description: 'Outward entry created successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.OUTWARD_CREATE)
  create(@Body() dto: CreateOutwardDto, @Req() req) {
    console.log('outward dto', dto);
    return this.outwardService.create(dto, req.user.sub);
  }
  @Post('create-local-outward')
  @RequirePermissions(Permission.OUTWARD_CREATE)
  @ApiOperation({
    summary: 'Create an outward WeightBridge coal dispatch entry',
  })
  @ApiBody({ type: CreateLocalOutwardDto })
  @ApiResponse({
    status: 201,
    description: 'Outward entry created successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.OUTWARD_CREATE)
  createLocalOutward(@Body() dto: CreateLocalOutwardDto, @Req() req) {
    return this.outwardService.createLocalOutward(dto, req.user.sub);
  }

  @Get('get-local')
  @RequirePermissions(Permission.OUTWARD_CREATE)
  @ApiOperation({ summary: 'Create an outward local coal dispatch entry' })
  @ApiBody({ type: CreateLocalOutwardDto })
  @ApiResponse({
    status: 201,
    description: 'Outward entry created successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.OUTWARD_CREATE)
  async getLocalOutward() {
    return this.outwardService.getLocalOutward();
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all outward entries' })
  @ApiResponse({ status: 200, description: 'List of outward entries' })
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
  findAll(@Query('page') page = '1', @Query('limit') limit = '10') {
    return this.outwardService.findAll(+page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get outward entry by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Outward entry ID',
  })
  @ApiResponse({ status: 200, description: 'Outward entry found' })
  @ApiResponse({ status: 404, description: 'Outward entry not found' })
  findOne(@Param('id') id: string) {
    return this.outwardService.findById(id);
  }

  @Patch(':id')
  @RequirePermissions(Permission.OUTWARD_UPDATE)
  @ApiOperation({ summary: 'Update outward entry by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Outward entry ID',
  })
  @ApiBody({ type: UpdateOutwardDto })
  @ApiResponse({
    status: 200,
    description: 'Outward entry updated successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.OUTWARD_UPDATE)
  update(@Param('id') id: string, @Body() dto: UpdateOutwardDto) {
    return this.outwardService.update(id, dto);
  }

  @Delete(':id')
  @RequirePermissions(Permission.OUTWARD_DELETE)
  @ApiOperation({ summary: 'Delete outward entry by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Outward entry ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Outward entry deleted successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.OUTWARD_DELETE)
  remove(@Param('id') id: string) {
    return this.outwardService.remove(id);
  }

  // @Post()
  // create(@Body() createOutwardDto: CreateOutwardDto) {
  //   return this.outwardService.create(createOutwardDto);
  // }

  // @Get()
  // findAll() {
  //   return this.outwardService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.outwardService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateOutwardDto: UpdateOutwardDto) {
  //   return this.outwardService.update(+id, updateOutwardDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.outwardService.remove(+id);
  // }
}
