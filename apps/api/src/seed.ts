import { NestFactory } from '@nestjs/core';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { AppModule } from './app.module.js';
import { AgencySettings } from './entities/agency-settings.entity.js';
import { Branch } from './entities/branch.entity.js';
import { Platform } from './entities/platform.entity.js';
import { User } from './entities/user.entity.js';

const PLATFORMS: Pick<Platform, 'code' | 'name' | 'type' | 'supportedModes'>[] =
  [
    {
      code: 'argenprop',
      name: 'Argenprop',
      type: 'portal',
      supportedModes: ['api', 'feed', 'manual'],
    },
    {
      code: 'inmobusqueda',
      name: 'InmoBusqueda',
      type: 'portal',
      supportedModes: ['api', 'feed', 'manual'],
    },
    {
      code: 'mercadolibre',
      name: 'MercadoLibre',
      type: 'portal',
      supportedModes: ['api', 'manual'],
    },
    {
      code: 'instagram',
      name: 'Instagram',
      type: 'social',
      supportedModes: ['manual'],
    },
  ];

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const agencySettingsRepository = app.get<Repository<AgencySettings>>(
    getRepositoryToken(AgencySettings),
  );
  const branchRepository = app.get<Repository<Branch>>(
    getRepositoryToken(Branch),
  );
  const platformRepository = app.get<Repository<Platform>>(
    getRepositoryToken(Platform),
  );
  const userRepository = app.get<Repository<User>>(getRepositoryToken(User));

  const settingsCount = await agencySettingsRepository.count();
  if (settingsCount === 0) {
    await agencySettingsRepository.save(
      agencySettingsRepository.create({
        singleton: true,
        name: 'InmoManager',
      }),
    );
    console.log('Agency settings seeded.');
  } else {
    console.log('Agency settings already exist, skipping.');
  }

  const mainBranch = await branchRepository.findOne({
    where: { isMain: true },
  });
  if (!mainBranch) {
    await branchRepository.save(
      branchRepository.create({
        code: 'CEN',
        name: 'Casa Central',
        isMain: true,
        isActive: true,
        address: {},
      }),
    );
    console.log('Main branch seeded.');
  } else {
    console.log('Main branch already exists, skipping.');
  }

  for (const platform of PLATFORMS) {
    const existing = await platformRepository.findOne({
      where: { code: platform.code },
    });
    if (!existing) {
      await platformRepository.save(platformRepository.create(platform));
      console.log(`Platform ${platform.code} seeded.`);
    }
  }

  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD) {
    const existingUser = await userRepository.findOne({
      where: { email: ADMIN_EMAIL },
    });
    if (!existingUser) {
      const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await userRepository.save(
        userRepository.create({
          email: ADMIN_EMAIL,
          name: ADMIN_NAME ?? 'Admin',
          passwordHash,
          role: 'admin',
          isActive: true,
        }),
      );
      console.log(`Admin user ${ADMIN_EMAIL} created.`);
    } else {
      console.log(`User ${ADMIN_EMAIL} already exists, skipping.`);
    }
  } else {
    console.log('ADMIN_EMAIL/ADMIN_PASSWORD not set, skipping admin user.');
  }

  await app.close();
}

void bootstrap();
