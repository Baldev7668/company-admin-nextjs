
import { NextResponse } from "next/server";
import { createSession } from "@/lib/session";

// Login API: browser is route ko POST request bhejega.
export async function POST(request: Request) {
  try {
    // Frontend se email aur password receive karo.
    const body = await request.json();

    const email = body.email?.trim().toLowerCase();
    const password = body.password;

    // Required fields check karo.
    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 }
      );
    }

    // TEMPORARY DEMO ONLY:
    // Real company project mein database se user verify hoga.
    const isValidUser =
      email === "admin@company.com" &&
      password === "Admin@123";

    if (!isValidUser) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    // Credentials sahi hain, ab session create karo.
    await createSession({
      userId: "user-001",
      email,
    });

    return NextResponse.json({
      message: "Login successful.",
    });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
