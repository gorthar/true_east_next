import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Trueeast Systems | ICT Solutions",
  description:
    "Design and installation services for integrated automation, communications, and electronic safety systems. All projects overseen by a certified RCDD.",
  keywords: [
    "ICT Solutions",
    "Communication Systems",
    "Security Systems",
    "Building Automation",
    "RCDD Certified",
    "Low Voltage",
    "Structured Cabling",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
