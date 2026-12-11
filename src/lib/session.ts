
import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Browser mein session cookie ka naam.
const COOKIE_NAME = "company_admin_session";

// Demo session 8 ghante tak valid rahega.
const SESSION_DURATION = 60 * 60 * 8;

// Session mein abhi hum user ki basic information rakh rahe hain.
type SessionPayload = {
  userId: string;
  email: string;
  expiresAt: number;
};

// Secret sirf server environment se milega.
function getSecret() {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET is missing in .env.local");
  }

  return secret;
}

// Session data ki signature generate karna.
function sign(value: string) {
  return createHmac("sha256", getSecret())
    .update(value)
    .digest("base64url");
}

// Session token ko verify karke user data return karna.
function verifyToken(token: string): SessionPayload | null {
  try {
    const [encodedPayload, receivedSignature] = token.split(".");

    if (!encodedPayload || !receivedSignature) {
      return null;
    }

    // Server apni expected signature generate karega.
    const expectedSignature = sign(encodedPayload);

    const receivedBuffer = Buffer.from(receivedSignature);
    const expectedBuffer = Buffer.from(expectedSignature);

    // Dono signatures compare karna.
    if (
      receivedBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(receivedBuffer, expectedBuffer)
    ) {
      return null;
    }

    // Signature sahi hai, ab session data decode karo.
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as SessionPayload;

    // Expiry check: session expire ho chuka hai to reject karo.
    if (payload.expiresAt < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

// Login successful hone par session create karna.
export async function createSession(user: {
  userId: string;
  email: string;
}) {
  const expiresAt = Date.now() + SESSION_DURATION * 1000;

  const payload: SessionPayload = {
    userId: user.userId,
    email: user.email,
    expiresAt,
  };

  // User data ko Base64URL mein encode karo.
  const encodedPayload = Buffer.from(
    JSON.stringify(payload)
  ).toString("base64url");

  // Encoded data ke saath server signature attach karo.
  const token = `${encodedPayload}.${sign(encodedPayload)}`;

  const cookieStore = await cookies();

  // Browser ko secure cookie set karne ka instruction.
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

// Protected page par session verify karna.
export async function verifySession() {
  const cookieStore = await cookies();

  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}

// Logout par session cookie delete karna.
export async function deleteSession() {
  const cookieStore = await cookies();

  cookieStore.delete(COOKIE_NAME);
}
