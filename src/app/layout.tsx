import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BLXCK//9626",
  description: "Classic block-dropping energy. Remixed for 2026.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-ui antialiased">{children}</body>
    </html>
  );
}
