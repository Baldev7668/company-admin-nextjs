import { getCachedAnnouncements } from "@/lib/cached-announcements";

export default async function CacheDemoPage() {
  // Cached announcements retrieve karenge
  const data = await getCachedAnnouncements();

  return (
    <div className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">
        Cached Announcements
      </h1>

      {data.posts.map(
        (post: { id: number; title: string; body: string }) => (
          <div
            key={post.id}
            className="rounded-xl border p-4"
          >
            <h2 className="font-semibold">{post.title}</h2>
            <p className="mt-2 text-sm text-gray-600">
              {post.body}
            </p>
          </div>
        )
      )}
    </div>
  );
}