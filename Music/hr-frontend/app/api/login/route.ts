import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (email === "admin@gmail.com" && password === "password123") {
    const res = NextResponse.json({ success: true });
    res.cookies.set("isAuthenticated", "true", {
      path: "/",
      httpOnly: true, // secure, not accessible via JS
      maxAge: 60 * 60 * 24, // 1 day
    });
    return res;
  }

  return NextResponse.json({ success: false, message: "Invalid credentials" });
}
