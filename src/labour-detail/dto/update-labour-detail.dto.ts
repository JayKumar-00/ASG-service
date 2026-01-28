import { PartialType } from '@nestjs/swagger';
import { CreateLabourDto } from './create-labour-detail.dto';

export class UpdateLabourDetailDto extends PartialType(CreateLabourDto) {}
