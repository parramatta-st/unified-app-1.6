import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const isProtected = url.pathname.startsWith('/print') || url.pathname.startsWith('/feedback');
  const authed = req.cookies.get('st_auth')?.value === '1';
  if (isProtected && !authed) {
    url.pathname = '/login';
    url.searchParams.set('next', req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/print/:path*','/feedback/:path*']
};
