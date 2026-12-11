import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Puri application ki default SEO settings
export const metadata: Metadata = {
  title: {
    default: "Company Admin",
    template: "%s | Company Admin",
  },

  description:
    "Company Admin Dashboard for managing employees, documents and business operations.",

  // Production mein apne actual domain se replace karna
  metadataBase: new URL("https://example.com"),

  openGraph: {
    title: "Company Admin Dashboard",
    description:
      "Manage employees, documents and company operations.",
    siteName: "Company Admin",
    type: "website",
  },
};



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
