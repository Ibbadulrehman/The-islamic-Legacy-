import { NextRequest, NextResponse } from 'next/server';
import {
  verifyAdminCredentials,
  createAdminSessionToken,
  checkAdminRequestAuth,
  COOKIE_NAME,
} from '@/lib/adminAuth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { success: false, message: 'Invalid administrative email or password.' },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful. Welcome to The Islamic Legacy Admin Console.',
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error during login.' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const isAuthenticated = checkAdminRequestAuth(req);
  return NextResponse.json({ authenticated: isAuthenticated });
}

export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    message: 'Logged out successfully.',
  });

  response.cookies.delete(COOKIE_NAME);
  return response;
}
