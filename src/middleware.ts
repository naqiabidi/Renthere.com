import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/jwt';
import { getToken } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  // 1. Try to verify the custom JWT cookie
  const tokenCookie = req.cookies.get('token')?.value;
  let decodedUser: any = null;

  if (tokenCookie) {
    decodedUser = await verifyToken(tokenCookie);
  }

  // 2. Fall back to NextAuth token check if custom JWT is not present
  if (!decodedUser) {
    try {
      const nextAuthToken = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || 'FallbackRentHereSecretKeyAtLeast32Chars',
      });
      if (nextAuthToken) {
        decodedUser = {
          id: nextAuthToken.id || nextAuthToken.sub,
          role: (nextAuthToken.role as string)?.toLowerCase() || 'customer',
        };
      }
    } catch (err) {
      console.error('Error fetching NextAuth token in middleware:', err);
    }
  }

  // Auth protection check
  const isProtectedRoute =
    path.startsWith('/dashboard') ||
    path.startsWith('/customer') ||
    path.startsWith('/business');

  if (isProtectedRoute) {
    if (!decodedUser) {
      const loginUrl = new URL('/auth/login', req.url);
      loginUrl.searchParams.set('callbackUrl', path);
      return NextResponse.redirect(loginUrl);
    }

    // Role-based protection: isolate customer and business views
    const userRole = decodedUser.role ? decodedUser.role.toLowerCase() : 'customer';

    if (path.startsWith('/business') && userRole !== 'business' && userRole !== 'admin') {
      return NextResponse.redirect(new URL('/customer/dashboard', req.url));
    }

    if (path.startsWith('/customer') && userRole !== 'customer' && userRole !== 'admin') {
      return NextResponse.redirect(new URL('/business/dashboard', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/customer/:path*', '/business/:path*'],
};
