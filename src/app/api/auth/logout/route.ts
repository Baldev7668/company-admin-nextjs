
import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/session";

// Logout API: current session cookie delete karo.
export async function POST() {
  await deleteSession();

  return NextResponse.json({
    message: "Logged out successfully.",
  });
}
