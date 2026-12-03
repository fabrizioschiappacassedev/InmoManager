import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const API_URL = process.env.API_URL ?? 'http://localhost:3001';
const ACCESS_TOKEN_COOKIE = 'access_token';
const REFRESH_TOKEN_COOKIE = 'refresh_token';

function decodeJwtExp(token: string): number | null {
  try {
    const payload = token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      '=',
    );
    const json = JSON.parse(atob(padded)) as { exp?: number };
    return json.exp ?? null;
  } catch {
    return null;
  }
}

function isExpired(token: string | undefined): boolean {
  if (!token) return true;
  const exp = decodeJwtExp(token);
  return exp === null || exp * 1000 <= Date.now();
}

async function refreshTokens(refreshToken: string) {
  const response = await fetch(`${API_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!response.ok) return null;
  return (await response.json()) as {
    accessToken: string;
    refreshToken: string;
  };
}

function setTokenCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string,
) {
  const isProduction = process.env.NODE_ENV === 'production';
  const exp = decodeJwtExp(accessToken);
  const accessMaxAge = exp ? Math.max(exp - Math.floor(Date.now() / 1000), 0) : 900;

  response.cookies.set(ACCESS_TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: accessMaxAge,
  });
  response.cookies.set(REFRESH_TOKEN_COOKIE, refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: 30 * 24 * 60 * 60,
  });
}

function clearTokenCookies(response: NextResponse) {
  response.cookies.delete(ACCESS_TOKEN_COOKIE);
  response.cookies.delete(REFRESH_TOKEN_COOKIE);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

  if (!isExpired(accessToken)) {
    return NextResponse.next();
  }

  if (refreshToken) {
    try {
      const tokens = await refreshTokens(refreshToken);
      if (tokens) {
        const response = NextResponse.next();
        setTokenCookies(response, tokens.accessToken, tokens.refreshToken);
        return response;
      }
    } catch {
      // fall through to redirect
    }
  }

  if (pathname === '/login') {
    const response = NextResponse.next();
    clearTokenCookies(response);
    return response;
  }

  const response = NextResponse.redirect(new URL('/login', request.url));
  clearTokenCookies(response);
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
