import { ApiProperty } from '@nestjs/swagger';

export class ListingResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  propertyId: string;

  @ApiProperty({ enum: ['sale', 'rent'] })
  operation: string;

  @ApiProperty({ enum: ['draft', 'active', 'paused', 'closed'] })
  status: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  currency: string;

  @ApiProperty({ required: false })
  expenses: number | null;

  @ApiProperty()
  expensesCurrency: string;

  @ApiProperty({ required: false })
  titleOverride: string | null;

  @ApiProperty({ required: false })
  descriptionOverride: string | null;

  @ApiProperty({ required: false, enum: ['sold', 'rented', 'withdrawn'] })
  closedReason: string | null;

  @ApiProperty({ required: false })
  closedAt: Date | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(listing: any): ListingResponseDto {
    return {
      id: listing.id,
      propertyId: listing.propertyId,
      operation: listing.operation,
      status: listing.status,
      price: listing.price,
      currency: listing.currency,
      expenses: listing.expenses,
      expensesCurrency: listing.expensesCurrency,
      titleOverride: listing.titleOverride,
      descriptionOverride: listing.descriptionOverride,
      closedReason: listing.closedReason,
      closedAt: listing.closedAt,
      createdAt: listing.createdAt,
      updatedAt: listing.updatedAt,
      deletedAt: listing.deletedAt,
    };
  }
}
