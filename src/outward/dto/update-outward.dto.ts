import { PartialType } from '@nestjs/swagger';
import { CreateOutwardDto } from './create-outward.dto';

export class UpdateOutwardDto extends PartialType(CreateOutwardDto) {}
