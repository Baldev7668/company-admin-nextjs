
import { NextResponse } from "next/server";
import { verifySession } from "@/lib/session";
import { serverEnv } from "@/lib/env";

// Backend API URL.
const API_URL = serverEnv.apiBaseUrl;

// Dynamic route params ka type.
type RouteContext = {
  params: Promise<{ id: string }>;
};

// User details update karna.
export async function PUT(
  request: Request,
  { params }: RouteContext
) {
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

    // URL se dynamic user ID receive karo.
    const { id } = await params;

    // Frontend se updated data receive karo.
    const body = await request.json();

    // Backend ko PUT request bhejo.
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: "PUT",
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
      { message: "Unable to update user." },
      { status: 500 }
    );
  }
}

// User delete karna.
export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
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

    // URL se user ID receive karo.
    const { id } = await params;

    // Backend ko DELETE request bhejo.
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to delete user." },
      { status: 500 }
    );
  }
}
