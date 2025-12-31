import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WiFi Health Monitor - Stop Guessing, Start Knowing",
  description:
    "Real-time WiFi monitoring, AI-powered predictions, and ISP throttling detection. Open source, privacy-first, and 100% free for Windows.",
  keywords: [
    "WiFi",
    "Monitor",
    "Health",
    "Internet Speed",
    "Throttling",
    "AI",
    "Windows",
    "Open Source",
  ],
  openGraph: {
    images: [
      {
        url: "https://asset.cloudinary.com/shareupload/b6888000299d69abf0da7fa237c58698",
        width: 1200,
        height: 630,
        alt: "WiFi Health Monitor Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://asset.cloudinary.com/shareupload/b6888000299d69abf0da7fa237c58698"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-body">{children}</body>
    </html>
  );
}
