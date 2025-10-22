// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type React from "react";
import "./globals.css";

/* Stub para Analytics (evita que Next se queje si no instalaste @vercel/analytics) */
function AnalyticsStub() {
  return null;
}

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fitness Tracker",
  description: "Track your running activities",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* CSS de Leaflet (mantén esto si usas Leaflet real; si no, no pasa nada) */}
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <AnalyticsStub />
      </body>
    </html>
  );
}
