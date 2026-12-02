import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@islamiclegacy.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'legacy2026admin';
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'islamic_legacy_super_secure_admin_jwt_secret_key_2026';
const COOKIE_NAME = 'til_admin_session';

export function verifyAdminCredentials(email?: string, password?: string): boolean {
  if (!email || !password) return false;
  return (
    email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
    password === ADMIN_PASSWORD
  );
}

export function createAdminSessionToken(): string {
  // Base64 encoded payload with timestamp and signature
  const payload = JSON.stringify({
    role: 'admin',
    email: ADMIN_EMAIL,
    timestamp: Date.now(),
  });
  const encodedPayload = Buffer.from(payload).toString('base64');
  const signature = Buffer.from(`${encodedPayload}.${SESSION_SECRET}`).toString('base64');
  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSessionToken(token?: string | null): boolean {
  if (!token) return false;
  try {
    const [encodedPayload, signature] = token.split('.');
    if (!encodedPayload || !signature) return false;

    const expectedSignature = Buffer.from(`${encodedPayload}.${SESSION_SECRET}`).toString('base64');
    if (signature !== expectedSignature) return false;

    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64').toString('utf-8'));
    if (payload.role !== 'admin') return false;

    // Check token age (valid for 7 days)
    const maxAge = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - payload.timestamp > maxAge) return false;

    return true;
  } catch {
    return false;
  }
}

export function isUserAdmin(): boolean {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    return verifyAdminSessionToken(token);
  } catch {
    return false;
  }
}

export function checkAdminRequestAuth(req: NextRequest): boolean {
  // Check cookie or Authorization header
  const tokenFromCookie = req.cookies.get(COOKIE_NAME)?.value;
  if (verifyAdminSessionToken(tokenFromCookie)) return true;

  const authHeader = req.headers.get('Authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    return verifyAdminSessionToken(token);
  }

  return false;
}

export { COOKIE_NAME };
