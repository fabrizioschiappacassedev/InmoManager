import { Request } from 'express';
import type { UserRole } from '../../entities/user.entity.js';

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
}
