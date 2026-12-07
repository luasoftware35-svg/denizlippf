import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { maintenance } from "@/lib/maintenance";

const PASS = ["/robots.txt", "/sitemap.xml", "/google4480a1aeaca1801d.html"];

const blankIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"></svg>`;

const page = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>denizlippf.com satılık</title>
  <link rel="icon" href="data:,">
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100svh;
      display: grid;
      place-items: center;
      background: #fff;
      color: #1c1c1c;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      text-align: center;
      padding: 32px 20px;
    }
    main { width: min(520px, 100%); }
    .kicker {
      margin: 0;
      color: #888;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.28em;
    }
    h1 {
      margin: 16px 0 0;
      font-size: clamp(28px, 6vw, 40px);
      font-weight: 500;
      letter-spacing: -0.03em;
    }
    p { margin: 14px 0 0; color: #888; font-size: 15px; line-height: 1.7; }
  </style>
</head>
<body>
  <main>
    <p class="kicker">SATILIK</p>
    <h1>denizlippf.com</h1>
    <p>Bu alan adı satılıktır.</p>
  </main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  if (!maintenance) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (PASS.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return NextResponse.next();
  }

  if (/\/favicon|\/apple-touch-icon|\/images\//.test(pathname)) {
    return new NextResponse(blankIcon, {
      status: 200,
      headers: {
        "content-type": "image/svg+xml",
        "cache-control": "no-store",
      },
    });
  }

  return new NextResponse(page, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
