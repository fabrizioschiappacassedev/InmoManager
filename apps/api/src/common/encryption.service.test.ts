import { Test } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';
import { describe, expect, it, beforeEach } from 'vitest';
import { EncryptionService } from './encryption.service.js';

describe('EncryptionService', () => {
  let service: EncryptionService;
  const key = randomBytes(32).toString('hex');

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        EncryptionService,
        {
          provide: ConfigService,
          useValue: { getOrThrow: () => key },
        },
      ],
    }).compile();

    service = module.get<EncryptionService>(EncryptionService);
  });

  it('should encrypt and decrypt round-trip', () => {
    const plaintext = JSON.stringify({ username: 'user', password: 'pass' });

    const encrypted = service.encrypt(plaintext);

    expect(encrypted).not.toContain('user');
    expect(encrypted).not.toContain('pass');
    expect(service.decrypt(encrypted)).toBe(plaintext);
  });

  it('should produce different ciphertexts for same plaintext', () => {
    const plaintext = 'secret';

    expect(service.encrypt(plaintext)).not.toBe(
      service.encrypt(plaintext),
    );
  });

  it('should fail to decrypt with wrong key', async () => {
    const otherModule = await Test.createTestingModule({
      providers: [
        EncryptionService,
        {
          provide: ConfigService,
          useValue: { getOrThrow: () => randomBytes(32).toString('hex') },
        },
      ],
    }).compile();
    const otherService = otherModule.get<EncryptionService>(EncryptionService);

    const encrypted = service.encrypt('secret');

    expect(() => otherService.decrypt(encrypted)).toThrow();
  });
});
