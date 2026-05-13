import type { Metadata } from "next";
import "@/styles/globals.css";
import { AppShell } from "@/components/shell/AppShell";
import { ToastHost } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "CLMS — Curriculum & Content Lifecycle Management",
  description:
    "Centralized Learning & Content Management System. UX4G-themed prototype.",
  icons: [{ rel: "icon", url: "/favicon.svg" }]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin=""
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
        <ToastHost />
      </body>
    </html>
  );
}
