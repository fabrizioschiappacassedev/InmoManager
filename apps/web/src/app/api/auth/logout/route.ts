import { NextResponse } from 'next/server';
import { clearAuthCookies, getRefreshToken } from '@/lib/session';
import { getApiUrl } from '@/lib/api';

export async function POST() {
  const refreshToken = await getRefreshToken();

  if (refreshToken) {
    await fetch(`${getApiUrl()}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
    }).catch(() => undefined);
  }

  await clearAuthCookies();
  return new NextResponse(null, { status: 204 });
}
