import { PartialType, OmitType } from '@nestjs/swagger';
import { CreatePropertyMediaDto } from './create-property-media.dto.js';

export class UpdatePropertyMediaDto extends PartialType(
  OmitType(CreatePropertyMediaDto, ['propertyId'])
) {}
