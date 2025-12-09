"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { useEffect } from "react";
import { listenAuth } from "@/lib/auth";
import { auth } from "@/lib/firebase";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    return listenAuth(async (user) => {
      if (!user) {
        Cookies.remove("firebaseToken");
        return;
      }

      const token = await user.getIdToken();
      Cookies.set("firebaseToken", token, { secure: true });
    });
  }, [pathname]);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
