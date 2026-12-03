import { NextResponse } from 'next/server';
import { setAuthCookies } from '@/lib/session';
import { getApiUrl } from '@/lib/api';
import { decodeJwt } from '@/lib/jwt';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = body?.email;
  const password = body?.password;

  if (typeof email !== 'string' || typeof password !== 'string') {
    return NextResponse.json(
      { message: 'Email and password are required' },
      { status: 400 },
    );
  }

  const response = await fetch(`${getApiUrl()}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    cache: 'no-store',
  });

  if (!response.ok) {
    return NextResponse.json(
      { message: 'Invalid email or password' },
      { status: 401 },
    );
  }

  const data = (await response.json()) as {
    accessToken: string;
    refreshToken: string;
    user: unknown;
  };

  const payload = decodeJwt(data.accessToken);
  const maxAge = payload?.exp
    ? Math.max(payload.exp - Math.floor(Date.now() / 1000), 0)
    : 900;

  await setAuthCookies(data.accessToken, data.refreshToken, maxAge);

  return NextResponse.json({ user: data.user });
}
