
import type { Metadata, Viewport } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "ITB — My Future College",
    template: "%s | ITB — My Future College",
  },
  description:
    "Explore Institut Teknologi Bandung. Discover campus life, academic programs, student inspiration, and future possibilities.",
  applicationName: "ITB — My Future College",
  keywords: [
    "Institut Teknologi Bandung",
    "ITB",
    "Campus Life",
    "Study Programs",
    "Digital Education",
    "My Future College",
  ],
  authors: [
    {
      name: "ITB — My Future College",
    },
  ],
  openGraph: {
    title: "ITB — My Future College",
    description:
      "A little digital space for dreams, knowledge, and inspiration.",
    siteName: "ITB — My Future College",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172554",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
        <Navbar />

        <main className="w-full flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
