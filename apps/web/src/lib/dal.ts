import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { getAccessToken } from './session';
import { decodeJwt, isExpired, type JwtPayload } from './jwt';

export const verifySession = cache(async (): Promise<JwtPayload> => {
  const token = await getAccessToken();
  const payload = token ? decodeJwt(token) : null;

  if (!payload || isExpired(payload)) {
    redirect('/login');
  }

  return payload;
});
