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
import { InwardService } from './inward.service';
import { CreateInwardDto } from './dto/create-inward.dto';
import { UpdateInwardDto } from './dto/update-inward.dto';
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
import { CreateLocalInwardDto } from './dto/create-inward-local.dto';

@ApiTags('Inward')
@ApiBearerAuth()
@Controller('inward')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class InwardController {
  constructor(private readonly inwardService: InwardService) {}

  @Post('create-inward')
  @RequirePermissions(Permission.INWARD_CREATE)
  @ApiOperation({ summary: 'Create inward weight bridge coal entry' })
  @ApiBody({ type: CreateInwardDto })
  @ApiResponse({
    status: 201,
    description: 'Inward entry created successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.INWARD_CREATE)
  create(@Body() dto: CreateInwardDto, @Req() req) {
    console.log('data inward', dto);
    console.log('REQ.USER 👉', req.user);
    return this.inwardService.create(dto, req.user.sub);
  }
  @Post('create-local-inward')
  @RequirePermissions(Permission.INWARD_CREATE)
  @ApiOperation({ summary: 'Create inward coal entry' })
  @ApiBody({ type: CreateLocalInwardDto })
  @ApiResponse({
    status: 201,
    description: 'Inward entry created successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.INWARD_CREATE)
  createLocalInward(@Body() dto: CreateLocalInwardDto, @Req() req) {
    console.log('local dto', dto);
    console.log('REQ.USER local 👉', req.user);
    return this.inwardService.createLocalInward(dto, req.user.sub);
  }

  @Get('get-local')
  @RequirePermissions(Permission.INWARD_CREATE)
  @ApiOperation({ summary: 'Create an inward local coal dispatch entry' })
  // @ApiBody({ type: CreateInwardDto })
  @ApiResponse({
    status: 201,
    description: 'Inward entry created successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.INWARD_CREATE)
  async getLocalInward() {
    return this.inwardService.getLocalInward();
  }

  @Get('all')
  @RequirePermissions(Permission.INWARD_CREATE)
  @ApiOperation({ summary: 'Create inward coal entry' })
  // @ApiBody({ type: CreateInwardDto })
  @ApiResponse({
    status: 201,
    description: 'Inward entry created successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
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
  findAll(@Query('page') page = '1', @Query('limit') limit = '10') {
    return this.inwardService.findAll(+page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get inward entry by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Inward entry ID',
  })
  @ApiResponse({ status: 200, description: 'Inward entry found' })
  @ApiResponse({ status: 404, description: 'Inward entry not found' })
  findOne(@Param('id') id: string) {
    return this.inwardService.findById(id);
  }

  // @Post()
  // create(@Body() createInwardDto: CreateInwardDto) {
  //   return this.inwardService.create(createInwardDto);
  // }

  // @Get()
  // findAll() {
  //   return this.inwardService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.inwardService.findOne(+id);
  // }

  @Patch('update/:id')
  @RequirePermissions(Permission.INWARD_UPDATE)
  @ApiOperation({ summary: 'Update inward entry by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Inward entry ID',
  })
  @ApiBody({ type: UpdateInwardDto })
  @ApiResponse({
    status: 200,
    description: 'Inward entry updated successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  update(@Param('id') id: string, @Body() updateInwardDto: UpdateInwardDto) {
    return this.inwardService.update(id, updateInwardDto);
  }

  @Delete('delete/:id')
  @RequirePermissions(Permission.INWARD_DELETE)
  @ApiOperation({ summary: 'Delete inward entry by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Inward entry ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Inward entry deleted successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  remove(@Param('id') id: string) {
    return this.inwardService.remove(id);
  }
}
