import { ApiProperty } from '@nestjs/swagger';
import { PropertyResponseDto } from './property-response.dto.js';

export class ListPropertiesResponseDto {
  @ApiProperty({ type: [PropertyResponseDto] })
  items: PropertyResponseDto[];

  @ApiProperty()
  meta: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
