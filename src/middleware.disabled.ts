import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware() {
  // For now, just let everything through - we'll handle auth in components
  return NextResponse.next();
}

export const config = {
  matcher: ['/userpage', '/adminpage'],
};

// Middleware is not supported when using `output: 'export'`. Remove it.
export {};
