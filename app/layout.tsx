import type { Metadata } from "next";
import { AuthProvider } from "@/components/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://YOUR-DOMAIN.com"),
  title: { default: "AI PowerHub | One Platform. All AI Tools.", template: "%s | AI PowerHub" },
  description: "Discover powerful AI tools for writing, studying, productivity, business, and creativity — all in one place.",
  openGraph: {
    title: "AI PowerHub | One Platform. All AI Tools.",
    description: "Discover AI tools for writing, studying, productivity, business, and creativity.",
    type: "website",
    url: "/",
  },
  twitter: { card: "summary", title: "AI PowerHub | One Platform. All AI Tools." },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}