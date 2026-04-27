import { NextResponse } from "next/server";
import { signAdminToken } from "@/lib/jwt";

export async function POST(req) {
  try {
    const { phone, password } = await req.json();

    if (!phone || !password) {
      return NextResponse.json(
        { success: false, error: "Phone and password required" },
        { status: 400 }
      );
    }

    if (
      phone === process.env.ADMIN_PHONE &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = await signAdminToken({ phone, role: "superadmin" });
      const response = NextResponse.json({ success: true, message: "Logged in successfully" });

      response.cookies.set("admin_session", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });

      return response;
    }

    return NextResponse.json(
      { success: false, error: "Invalid administrative credentials" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Administrative Portal Error" },
      { status: 500 }
    );
  }
}
