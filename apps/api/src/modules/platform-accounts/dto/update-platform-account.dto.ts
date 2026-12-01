import { PartialType, OmitType } from '@nestjs/swagger';
import { CreatePlatformAccountDto } from './create-platform-account.dto.js';

export class UpdatePlatformAccountDto extends PartialType(
  OmitType(CreatePlatformAccountDto, ['platformId', 'branchId'])
) {}
