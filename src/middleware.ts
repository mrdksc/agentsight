import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Handle unknown challenge sub-routes
  if (pathname.match(/^\/challenges\/[^\/]+\/.*$/)) {
    const challengeSlug = pathname.split('/')[2];
    const subRoute = pathname.split('/')[3];
    
    // List of valid sub-routes
    const validSubRoutes = ['datasets', 'rules', 'leaderboard', 'register', 'submit'];
    
    if (subRoute && !validSubRoutes.includes(subRoute)) {
      // Redirect to main challenge page
      const redirectUrl = new URL(`/challenges/${challengeSlug}`, request.url);
      redirectUrl.searchParams.set('toast', 'invalid-route');
      return NextResponse.redirect(redirectUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/challenges/:path*',
  ],
};
