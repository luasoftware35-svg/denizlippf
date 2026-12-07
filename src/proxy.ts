import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { maintenance } from "@/lib/maintenance";

const PASS = [
  "/_next",
  "/images",
  "/favicon.ico",
  "/favicon.svg",
  "/robots.txt",
  "/sitemap.xml",
  "/google4480a1aeaca1801d.html",
];

const page = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Bakımda | Inside</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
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
    main { width: min(420px, 100%); }
    .mark {
      margin: 0;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.42em;
    }
    .bar {
      width: 36px;
      height: 1px;
      margin: 18px auto 0;
      background: #a89376;
    }
    h1 {
      margin: 22px 0 0;
      font-size: 28px;
      font-weight: 500;
      letter-spacing: -0.03em;
    }
    p { margin: 14px 0 0; color: #888; font-size: 15px; line-height: 1.7; }
    .actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 28px;
    }
    a {
      display: block;
      min-height: 44px;
      padding: 12px 16px;
      text-decoration: none;
      font-size: 14px;
      letter-spacing: 0.02em;
    }
    .phone { color: #1c1c1c; border: 1px solid #e6e6e6; }
    .wa { color: #fff; background: #1c1c1c; }
  </style>
</head>
<body>
  <main>
    <p class="mark">INSIDE</p>
    <div class="bar" aria-hidden="true"></div>
    <h1>Sayfa şu an bakımda</h1>
    <p>Kısa süre içinde yeniden açılacak. Randevu için arayabilir veya WhatsApp’tan yazabilirsiniz.</p>
    <div class="actions">
      <a class="phone" href="tel:+905362700795">0 536 270 07 95</a>
      <a class="wa" href="https://wa.me/905362700795">WhatsApp</a>
    </div>
  </main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  if (!maintenance) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (PASS.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return NextResponse.next();
  }

  return new NextResponse(page, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "retry-after": "86400",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
