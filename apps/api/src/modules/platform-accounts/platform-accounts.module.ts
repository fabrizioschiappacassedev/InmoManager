import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlatformAccountsService } from './platform-accounts.service.js';
import { PlatformAccountsController } from './platform-accounts.controller.js';
import { PlatformAccount } from '../../entities/platform-account.entity.js';
import { EncryptionService } from '../../common/encryption.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([PlatformAccount])],
  controllers: [PlatformAccountsController],
  providers: [PlatformAccountsService, EncryptionService],
  exports: [PlatformAccountsService, EncryptionService],
})
export class PlatformAccountsModule {}
