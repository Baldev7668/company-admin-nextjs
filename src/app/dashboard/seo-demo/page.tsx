// Is page ka SEO metadata
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Settings",

  description:
    "SEO settings and metadata management in Company Admin Dashboard.",

  openGraph: {
    title: "SEO Settings - Company Admin",
    description:
      "Manage SEO information for the company dashboard.",
  },
};

export default function SeoDemoPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        Metadata & SEO Demo
      </h1>

      <p className="mt-2 text-gray-600">
        This page has its own SEO metadata.
      </p>
    </div>
  );
}