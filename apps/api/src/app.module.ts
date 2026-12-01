import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from './typeorm/typeorm.module.js';
import { HealthModule } from './health/health.module.js';
import { PropertiesModule } from './modules/properties/properties.module.js';
import { BranchesModule } from './modules/branches/branches.module.js';
import { ContactsModule } from './modules/contacts/contacts.module.js';
import { AgencySettingsModule } from './modules/agency-settings/agency-settings.module.js';
import { PlatformsModule } from './modules/platforms/platforms.module.js';
import { PlatformAccountsModule } from './modules/platform-accounts/platform-accounts.module.js';
import { ListingsModule } from './modules/listings/listings.module.js';
import { PublicationsModule } from './modules/publications/publications.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { validateEnv } from './config/env.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    TypeOrmModule,
    HealthModule,
    PropertiesModule,
    BranchesModule,
    ContactsModule,
    AgencySettingsModule,
    PlatformsModule,
    PlatformAccountsModule,
    ListingsModule,
    PublicationsModule,
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
