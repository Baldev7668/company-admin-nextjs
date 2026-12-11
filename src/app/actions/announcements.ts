
"use server";

import { verifySession } from "@/lib/session";
import { serverEnv } from "@/lib/env";

// Form action ka response structure.
export type AnnouncementState = {
  status: "idle" | "success" | "error";
  message: string;
  announcement?: {
    id: number;
    title: string;
    body: string;
  };
};

// Server Action: announcement create karna.
export async function createAnnouncement(
  previousState: AnnouncementState,
  formData: FormData
): Promise<AnnouncementState> {

  // Har Server Action mein authentication verify karo.
  const session = await verifySession();

  if (!session) {
    return {
      status: "error",
      message: "Unauthorized. Please login again.",
    };
  }

  // Form se values receive karo.
  const title = String(
    formData.get("title") ?? ""
  ).trim();

  const body = String(
    formData.get("body") ?? ""
  ).trim();

  // Required fields validate karo.
  if (!title || !body) {
    return {
      status: "error",
      message: "Title and description are required.",
    };
  }

  if (title.length < 5) {
    return {
      status: "error",
      message: "Title must contain at least 5 characters.",
    };
  }

  try {
    // Backend API ko server se request bhejo.
    const response = await fetch(
      `${serverEnv.apiBaseUrl}/posts/add`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        // DummyJSON demo mein userId numeric hai.
        body: JSON.stringify({
          title,
          body,
          userId: 1,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        status: "error",
        message: "Unable to publish announcement.",
      };
    }

    // Successful result return karo.
    return {
      status: "success",
      message: "Announcement published successfully!",
      announcement: {
        id: data.id,
        title: data.title,
        body: data.body,
      },
    };

  } catch {
    return {
      status: "error",
      message: "Backend connection failed.",
    };
  }
}
