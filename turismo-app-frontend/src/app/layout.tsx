import type { Metadata } from "next";
import { Toaster } from "sonner";

import Navbar from "./componentes/Navbar";

import "./globals.css";

export const metadata: Metadata = {
  title: "Sakura Travel",
  description: "Viajes Premium por Asia",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>

        <Navbar />

        {children}

        <Toaster
          richColors
          position="top-right"
        />

      </body>
    </html>
  );
}