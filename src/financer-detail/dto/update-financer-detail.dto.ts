import { PartialType } from '@nestjs/swagger';
import { CreateFinancerDetailDto } from './create-financer-detail.dto';

export class UpdateFinancerDetailDto extends PartialType(
  CreateFinancerDetailDto,
) {}
