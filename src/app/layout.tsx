import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Meridian Houston | Downtown Business Hotel",
  description: "Engineered for the efficient traveler. Full-service business hotel steps from the Houston Convention Center, METRORail, and downtown business district.",
  keywords: "business hotel, Houston downtown hotel, convention center hotel, meeting rooms Houston, The Meridian",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
