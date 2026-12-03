import { NextRequest, NextResponse } from 'next/server';

// portfolio.<domain> serves the same page as the main domain.
export function proxy(request: NextRequest) {
  const hostname = request.headers.get('host') || '';

  if (hostname.startsWith('portfolio.')) {
    const url = request.nextUrl.clone();
    url.pathname = '/portfolio';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

// Only the root path is ever rewritten, so don't run on anything else.
export const config = {
  matcher: ['/'],
};
