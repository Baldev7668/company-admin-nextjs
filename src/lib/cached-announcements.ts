import { cacheLife, cacheTag } from "next/cache";

// Announcements ka data cache karke return karenge
export async function getCachedAnnouncements() {
  "use cache";

  // Cache ka lifetime: minutes profile
  cacheLife("minutes");

  // Is cache ko announcements tag se identify karenge
  cacheTag("announcements");

  const response = await fetch(
    "https://dummyjson.com/posts?limit=5"
  );

  if (!response.ok) {
    throw new Error("Announcements fetch failed");
  }

  return response.json();
}