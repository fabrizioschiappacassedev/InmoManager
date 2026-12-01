import { Module, Global } from '@nestjs/common';
import { TypeOrmModule as NestTypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmService } from './typeorm.service.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

@Global()
@Module({
  imports: [
    NestTypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        entities: [join(__dirname, '../**/*.entity{.ts,.js}')],
        synchronize: process.env.TYPEORM_SYNC === 'true',
      }),
    }),
  ],
  providers: [TypeOrmService],
  exports: [TypeOrmService],
})
export class TypeOrmModule {}
