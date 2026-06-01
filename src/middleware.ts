import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Enforce role isolation crossover interceptions
    if (path.startsWith('/business') && token?.role !== 'BUSINESS') {
      return NextResponse.redirect(new URL('/customer/dashboard', req.url));
    }

    if (path.startsWith('/customer') && token?.role !== 'CUSTOMER') {
      return NextResponse.redirect(new URL('/business/dashboard', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: '/auth/login',
    },
  }
);

export const config = {
  matcher: ['/dashboard/:path*', '/customer/:path*', '/business/:path*'],
};
