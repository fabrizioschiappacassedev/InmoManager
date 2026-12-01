import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UnauthorizedException } from '@nestjs/common';
import { createHash } from 'crypto';
import { vi } from 'vitest';
import * as bcrypt from 'bcryptjs';
import { User } from '../../entities/user.entity.js';
import { RefreshToken } from '../../entities/refresh-token.entity.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';

const hashToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

describe('AuthService', () => {
  let service: AuthService;
  let passwordHash: string;

  const mockUser = {
    id: '123e4567-e89b-12d3-a456-426614174009',
    email: 'admin@inmomanager.com',
    passwordHash: '',
    name: 'Admin User',
    role: 'admin',
    isActive: true,
    branches: [],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  };

  const mockUserRepository = {
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  };

  const mockRefreshTokenRepository = {
    findOne: vi.fn(),
    create: vi.fn((data) => data),
    save: vi.fn((data) => Promise.resolve({ id: 'rt-1', ...data })),
    update: vi.fn(),
  };

  const mockJwtService = {
    signAsync: vi.fn().mockResolvedValue('mock-access-token'),
  };

  const mockConfigService = {
    get: vi.fn((key: string, defaultValue?: unknown) => {
      if (key === 'REFRESH_TOKEN_EXPIRES_IN_DAYS') return 30;
      return defaultValue;
    }),
  };

  beforeAll(async () => {
    passwordHash = await bcrypt.hash('password123', 10);
    mockUser.passwordHash = passwordHash;
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: mockUserRepository },
        {
          provide: getRepositoryToken(RefreshToken),
          useValue: mockRefreshTokenRepository,
        },
        { provide: JwtService, useValue: mockJwtService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('login', () => {
    const loginDto: LoginDto = {
      email: 'admin@inmomanager.com',
      password: 'password123',
    };

    it('should return tokens and user on valid credentials', async () => {
      mockUserRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.login(loginDto);

      expect(result.accessToken).toBe('mock-access-token');
      expect(result.refreshToken).toBeTruthy();
      expect(result.user.email).toBe('admin@inmomanager.com');
      expect(mockJwtService.signAsync).toHaveBeenCalledWith({
        sub: mockUser.id,
        email: mockUser.email,
        role: mockUser.role,
      });
      expect(mockRefreshTokenRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({
          userId: mockUser.id,
          tokenHash: expect.any(String),
        }),
      );
    });

    it('should throw UnauthorizedException on wrong password', async () => {
      mockUserRepository.findOne.mockResolvedValue(mockUser);

      await expect(
        service.login({ email: loginDto.email, password: 'wrong' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException on unknown email', async () => {
      mockUserRepository.findOne.mockResolvedValue(null);

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException on inactive user', async () => {
      mockUserRepository.findOne.mockResolvedValue({
        ...mockUser,
        isActive: false,
      });

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });

  describe('refresh', () => {
    it('should rotate tokens on valid refresh token', async () => {
      const rawToken = 'valid-refresh-token';
      const storedToken = {
        id: 'rt-1',
        userId: mockUser.id,
        tokenHash: hashToken(rawToken),
        expiresAt: new Date(Date.now() + 86400000),
        revokedAt: null,
        user: mockUser,
      } as unknown as RefreshToken;

      mockRefreshTokenRepository.findOne.mockResolvedValue(storedToken);

      const result = await service.refresh(rawToken);

      expect(storedToken.revokedAt).not.toBeNull();
      expect(mockRefreshTokenRepository.save).toHaveBeenCalledWith(
        storedToken,
      );
      expect(result.accessToken).toBe('mock-access-token');
      expect(result.refreshToken).toBeTruthy();
      expect(result.refreshToken).not.toBe(rawToken);
    });

    it('should throw UnauthorizedException on revoked token', async () => {
      const storedToken = {
        id: 'rt-1',
        tokenHash: hashToken('revoked-token'),
        expiresAt: new Date(Date.now() + 86400000),
        revokedAt: new Date(),
        user: mockUser,
      } as unknown as RefreshToken;

      mockRefreshTokenRepository.findOne.mockResolvedValue(storedToken);

      await expect(service.refresh('revoked-token')).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException on expired token', async () => {
      const storedToken = {
        id: 'rt-1',
        tokenHash: hashToken('expired-token'),
        expiresAt: new Date(Date.now() - 86400000),
        revokedAt: null,
        user: mockUser,
      } as unknown as RefreshToken;

      mockRefreshTokenRepository.findOne.mockResolvedValue(storedToken);

      await expect(service.refresh('expired-token')).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException on unknown token', async () => {
      mockRefreshTokenRepository.findOne.mockResolvedValue(null);

      await expect(service.refresh('unknown-token')).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });

  describe('logout', () => {
    it('should revoke the refresh token', async () => {
      const rawToken = 'logout-token';
      await service.logout(rawToken);

      expect(mockRefreshTokenRepository.update).toHaveBeenCalledWith(
        expect.objectContaining({ tokenHash: hashToken(rawToken) }),
        expect.objectContaining({ revokedAt: expect.any(Date) }),
      );
    });
  });
});
