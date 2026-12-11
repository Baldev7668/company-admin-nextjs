
import { redirect } from "next/navigation";

import { verifySession } from "@/lib/session";
import AnnouncementForm from "@/components/announcements/AnnouncementForm";

export default async function ServerActionsDemoPage() {

  // Page access karne se pehle session verify karo.
  const session = await verifySession();

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-8">

      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Company Announcements
          </h1>

          <p className="mt-2 text-slate-600">
            Publish important announcements for your team.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Logged in as: {session.email}
          </p>
        </div>

        <AnnouncementForm />

      </div>

    </main>
  );
}
