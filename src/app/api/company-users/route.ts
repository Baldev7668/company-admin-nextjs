
import { NextResponse } from "next/server";
import { verifySession } from "@/lib/session";
import { serverEnv } from "@/lib/env";

// Backend URL environment variable se read karna.
const API_URL = serverEnv.apiBaseUrl;

// Users list receive karna.
export async function GET() {
  try {
    // Sabse pehle login session verify karo.
    const session = await verifySession();

    // Login nahi hai to API access deny karo.
    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    if (!API_URL) {
      return NextResponse.json(
        { message: "Backend URL is not configured." },
        { status: 500 }
      );
    }

    // Backend ko GET request bhejo.
    const response = await fetch(
      `${API_URL}/users?limit=10&select=id,firstName,lastName,email,age`,
      {
        cache: "no-store",
      }
    );

    const data = await response.json();

    // Backend ka response frontend ko return karo.
    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to fetch users from backend." },
      { status: 500 }
    );
  }
}

// Naya user create karna.
export async function POST(request: Request) {
  try {
    // Login session verify karo.
    const session = await verifySession();

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    if (!API_URL) {
      return NextResponse.json(
        { message: "Backend URL is not configured." },
        { status: 500 }
      );
    }

    // Frontend se form data receive karo.
    const body = await request.json();

    // Required fields validate karo.
    if (!body.firstName || !body.lastName || !body.email) {
      return NextResponse.json(
        { message: "First name, last name and email are required." },
        { status: 400 }
      );
    }

    // Backend ke create-user endpoint ko request bhejo.
    const response = await fetch(`${API_URL}/users/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to create user." },
      { status: 500 }
    );
  }
}
