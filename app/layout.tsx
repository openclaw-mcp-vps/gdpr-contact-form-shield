import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Contact Form Shield – Auto-deleting contact forms for EU compliance",
  description: "Drop-in contact form widget that auto-deletes submissions after configurable periods and handles GDPR deletion requests. Built for European small businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0de1bb78-714c-4f85-9ab4-0017477808b3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
