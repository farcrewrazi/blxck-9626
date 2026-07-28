import type { Metadata } from "next";
import { Press_Start_2P, Space_Grotesk } from "next/font/google";
import { AccessibilityProvider } from "@/lib/accessibility";
import { ThemeProvider } from "@/lib/theme/ThemeProvider";
import "./globals.css";

const display = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const ui = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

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
    <html lang="en" className={`${display.variable} ${ui.variable}`}>
      <body className="font-ui antialiased">
        <AccessibilityProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
