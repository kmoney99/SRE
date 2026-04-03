import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "AutoTask AI — Dashboard",
  description:
    "AI Receptionist for HVAC & Home Service Businesses. Answer calls 24/7, qualify leads, book appointments.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/*
        Using system font stack instead of Google Fonts (next/font/google)
        to avoid the external network dependency during build.
        In production with internet access, restore:
          import { Inter } from "next/font/google";
          const inter = Inter({ subsets: ["latin"] });
          <body className={inter.className}>
      */}
      <body style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}>
        <div className="flex h-screen overflow-hidden bg-slate-50">
          {/* Fixed sidebar */}
          <Sidebar />

          {/* Main content area */}
          <main className="flex-1 overflow-y-auto">
            <div className="min-h-full">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
