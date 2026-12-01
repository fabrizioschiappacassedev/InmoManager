import { ApiProperty } from '@nestjs/swagger';

export class AgencySettingsResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ required: false })
  legalName: string | null;

  @ApiProperty({ required: false })
  taxId: string | null;

  @ApiProperty({ required: false })
  logoKey: string | null;

  @ApiProperty({ required: false })
  logoDarkKey: string | null;

  @ApiProperty({ required: false })
  faviconKey: string | null;

  @ApiProperty({ required: false })
  primaryColor: string | null;

  @ApiProperty({ required: false })
  secondaryColor: string | null;

  @ApiProperty({ required: false })
  accentColor: string | null;

  @ApiProperty({ required: false })
  email: string | null;

  @ApiProperty({ required: false })
  phone: string | null;

  @ApiProperty({ required: false })
  whatsapp: string | null;

  @ApiProperty({ required: false })
  website: string | null;

  @ApiProperty({ required: false, type: Object })
  socials: Record<string, string> | null;

  @ApiProperty()
  defaultCurrency: string;

  @ApiProperty()
  timezone: string;

  @ApiProperty({ required: false })
  listingFooter: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(settings: any): AgencySettingsResponseDto {
    return {
      id: settings.id,
      name: settings.name,
      legalName: settings.legalName,
      taxId: settings.taxId,
      logoKey: settings.logoKey,
      logoDarkKey: settings.logoDarkKey,
      faviconKey: settings.faviconKey,
      primaryColor: settings.primaryColor,
      secondaryColor: settings.secondaryColor,
      accentColor: settings.accentColor,
      email: settings.email,
      phone: settings.phone,
      whatsapp: settings.whatsapp,
      website: settings.website,
      socials: settings.socials,
      defaultCurrency: settings.defaultCurrency,
      timezone: settings.timezone,
      listingFooter: settings.listingFooter,
      createdAt: settings.createdAt,
      updatedAt: settings.updatedAt,
      deletedAt: settings.deletedAt,
    };
  }
}
