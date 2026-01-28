import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { DoReportService } from './do-report.service';
import { CreateDoReportDto } from './dto/create-do-report.dto';
import { UpdateDoReportDto } from './dto/update-do-report.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('DO Report')
@ApiBearerAuth()
@Controller('do-report')
export class DoReportController {
  constructor(private readonly doReportService: DoReportService) {}

  @Post('create-do-report')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary: 'Create DO Report',
    description: 'Creates a new Delivery Order (DO) report for coal management',
  })
  @ApiBody({
    type: CreateDoReportDto,
    description: 'DO Report creation payload',
  })
  @ApiResponse({
    status: 201,
    description: 'DO Report created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request payload',
  })
  create(@Body() createDoReportDto: CreateDoReportDto) {
    return this.doReportService.create(createDoReportDto);
  }

  // GET /do-report?page=2&limit=5
  @Get('all')
  @ApiOperation({ summary: 'Create inward coal entry' })
  @ApiBody({ type: CreateDoReportDto })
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
    return this.doReportService.getDoReports(+page, +limit);
  }

  @Get('do-number/:doNumber')
  @ApiOperation({ summary: 'Get do report by ID' })
  @ApiParam({
    name: 'doNumber',
    example: '65a1f9a4c3d2e10012abcd34',
    description: 'Do report number',
  })
  @ApiResponse({ status: 200, description: 'Do report entry found' })
  @ApiResponse({ status: 404, description: 'Do report entry not found' })
  async findByDoNumber(@Param('doNumber') doNumber: string) {
    return this.doReportService.getDoReportByDoNumber(doNumber);
  }
}
