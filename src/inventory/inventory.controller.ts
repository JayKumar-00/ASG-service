import { Controller, Get, Param, UseGuards, Query } from '@nestjs/common';
import { InventoryService } from './inventory.service';
// import { CreateInventoryDto } from './dto/create-inventory.dto';
// import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/auth/guards/permissions.guard';
import { RequirePermissions } from 'src/auth/decorators/permissions.decorator';
import { Permission } from 'src/auth/permissions/permissions.enum';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Inventory')
@ApiBearerAuth()
@Controller('inventory')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  @ApiOperation({ summary: 'Get all inventory records' })
  @ApiResponse({
    status: 200,
    description: 'Inventory list retrieved successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.INVENTORY_VIEW)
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
  findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.inventoryService.findAll(+page, +limit);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all inventory records' })
  @ApiResponse({
    status: 200,
    description: 'Inventory list retrieved successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @RequirePermissions(Permission.INVENTORY_VIEW)
  getAll() {
    return this.inventoryService.getAll();
  }

  // 📊 Area-wise summary
  @Get('summary/area')
  @ApiOperation({ summary: 'Get area-wise inventory summary' })
  @ApiResponse({
    status: 200,
    description: 'Area-wise summary retrieved successfully',
  })
  @RequirePermissions(Permission.INVENTORY_VIEW)
  areaSummary() {
    return this.inventoryService.areaWiseSummary();
  }

  // 📊 Grade + Size summary
  @Get('summary/grade-size')
  @ApiOperation({ summary: 'Get grade and size-wise inventory summary' })
  @ApiResponse({
    status: 200,
    description: 'Grade-size summary retrieved successfully',
  })
  @RequirePermissions(Permission.INVENTORY_VIEW)
  gradeSizeSummary() {
    return this.inventoryService.gradeSizeSummary();
  }

  // @Post()
  // @ApiOperation({ summary: 'Create new inventory record' })
  // @ApiBody({ type: CreateInventoryDto })
  // @ApiResponse({ status: 201, description: 'Inventory created successfully' })
  // @ApiResponse({
  //   status: 403,
  //   description: 'Forbidden - insufficient permissions',
  // })
  // create(@Body() createInventoryDto: CreateInventoryDto) {
  //   return this.inventoryService.create(createInventoryDto);
  // }

  // @Get()
  // findAll() {
  //   return this.inventoryService.findAll();
  // }

  @Get(':id')
  @RequirePermissions(Permission.INVENTORY_VIEW)
  @ApiOperation({ summary: 'Get inventory by ID' })
  @ApiParam({
    name: 'id',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Inventory record ID',
  })
  @ApiResponse({ status: 200, description: 'Inventory record found' })
  @ApiResponse({ status: 404, description: 'Inventory record not found' })
  findOne(@Param('id') id: string) {
    return this.inventoryService.findOne(id);
  }

  // @Patch(':id')
  // @ApiOperation({ summary: 'Update inventory by ID' })
  // @ApiParam({
  //   name: 'id',
  //   example: '65a1f9a4c3d2e10012abcd34',
  //   description: 'Inventory record ID',
  // })
  // @ApiBody({ type: UpdateInventoryDto })
  // @ApiResponse({ status: 200, description: 'Inventory updated successfully' })
  // @ApiResponse({
  //   status: 403,
  //   description: 'Forbidden - insufficient permissions',
  // })
  // update(
  //   @Param('id') id: string,
  //   @Body() updateInventoryDto: UpdateInventoryDto,
  // ) {
  //   return this.inventoryService.update(+id, updateInventoryDto);
  // }

  // @Delete(':id')
  // @ApiOperation({ summary: 'Update inventory by ID' })
  // @ApiParam({
  //   name: 'id',
  //   example: '65a1f9a4c3d2e10012abcd34',
  //   description: 'Inventory record ID',
  // })
  // @ApiBody({ type: UpdateInventoryDto })
  // @ApiResponse({ status: 200, description: 'Inventory updated successfully' })
  // @ApiResponse({
  //   status: 403,
  //   description: 'Forbidden - insufficient permissions',
  // })
  // remove(@Param('id') id: string) {
  //   return this.inventoryService.remove(+id);
  // }
}
