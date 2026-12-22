import { NextResponse } from 'next/server';

// Forward the URL preference to layouts and metadata as well as the page.
// Persist only in the browser, so prefetching a link cannot change a preference.
export function proxy(request) {
  const headers = new Headers(request.headers);
  const query = request.nextUrl.searchParams.get('lang');
  const language = query === 'ko' || query === 'en' ? query : request.cookies.get('again1907-lang')?.value;
  headers.set('x-again1907-language', language === 'en' ? 'en' : 'ko');
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/', '/history', '/invite', '/gathering/:path*', '/faq', '/lookup', '/register', '/schedule'],
};
