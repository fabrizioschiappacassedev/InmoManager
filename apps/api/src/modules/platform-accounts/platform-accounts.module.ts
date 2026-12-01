import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlatformAccountsService } from './platform-accounts.service.js';
import { PlatformAccountsController } from './platform-accounts.controller.js';
import { PlatformAccount } from '../../entities/platform-account.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([PlatformAccount])],
  controllers: [PlatformAccountsController],
  providers: [PlatformAccountsService],
  exports: [PlatformAccountsService],
})
export class PlatformAccountsModule {}
