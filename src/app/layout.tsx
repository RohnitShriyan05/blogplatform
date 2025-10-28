// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./global.css";
import { TRPCProvider } from "@/lib/trpc/provider";
import { AuthProvider } from "@/contexts/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BlogPlatform - Multi-User Blogging Platform",
  description: "A modern blogging platform built with Next.js 15 and tRPC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <TRPCProvider>{children}</TRPCProvider>
        </AuthProvider>
      </body>
    </html>
  );
}   