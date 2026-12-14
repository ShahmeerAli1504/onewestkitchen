import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createToken, safeEqual } from "@/lib/admin-auth";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security";

export async function POST(req: Request) {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  const url = new URL(req.url);

  if (!sameOrigin(req)) return new NextResponse("Forbidden", { status: 403 });

  if (!password || !secret || secret.length < 16) {
    return NextResponse.redirect(new URL("/admin/login?error=disabled", url), 303);
  }

  // 5 tries per 15 minutes per address.
  if (!rateLimit(`login:${clientIp(req)}`, 5, 15 * 60_000)) {
    return NextResponse.redirect(new URL("/admin/login?error=invalid", url), 303);
  }

  const form = await req.formData();
  const given = String(form.get("password") ?? "").slice(0, 256);

  if (!(await safeEqual(given, password))) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return NextResponse.redirect(new URL("/admin/login?error=invalid", url), 303);
  }

  const res = NextResponse.redirect(new URL("/admin", url), 303);
  res.cookies.set(ADMIN_COOKIE, await createToken(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
