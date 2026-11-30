import {NextResponse, type NextRequest} from 'next/server';

const LOCALES = ['en', 'es'];

export function middleware(req: NextRequest) {
  const {pathname} = req.nextUrl;
  if (pathname === '/') return NextResponse.redirect(new URL('/en', req.url), 308);
  const first = pathname.split('/')[1];
  if (!LOCALES.includes(first)) {
    // Unknown top-level path: render the localized 404 with a 404 status.
    return NextResponse.rewrite(new URL('/en/__not-found__', req.url));
  }
  return NextResponse.next();
}

export const config = {
  // Skip Next internals, static files and generated crawl files.
  matcher: ['/((?!_next|api|brand|cartoon|fonts|favicon|robots.txt|sitemap.xml|llms.txt|llms-full.txt|.*\\.[a-z0-9]+$).*)'],
};
