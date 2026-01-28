import { PartialType } from '@nestjs/swagger';
import { CreateDoReportDto } from './create-do-report.dto';

export class UpdateDoReportDto extends PartialType(CreateDoReportDto) {}
