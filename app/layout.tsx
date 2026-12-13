import type { Metadata } from "next";
import { AuthProvider } from "@/components/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://premiertravel-github.vercel.app"),
  title: "AI PowerHub | One Platform. All AI Tools.",
  description: "AI PowerHub brings AI chat, writing, documents, study, coding and productivity tools into one workspace.",
  openGraph: {
    title: "AI PowerHub | Unlock the Power of AI",
    description: "Smarter work, creative ideas, learning and productivity in one AI platform.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem("ai-powerhub-theme");if(t==="dark")document.documentElement.dataset.theme="dark";}catch(e){}})();` }} />
      </head>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}