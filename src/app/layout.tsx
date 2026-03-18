import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CloseLoop Growth Systems — Turn Every Click Into a Booked Customer",
  description:
    "We build high-conversion websites paired with AI voice agents that answer, qualify, and schedule leads 24/7. No missed calls. No lost revenue.",
  keywords: [
    "conversion website",
    "AI call agent",
    "lead generation",
    "booking automation",
    "CloseLoop",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
