import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { Glow } from "@/components/ui/Glow";
import { HudOverlay } from "@/components/ui/HudOverlay";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aera TechLabs — Engineering Intelligent Systems",
  description:
    "Aera TechLabs develops intelligent software, autonomous systems, robotics and next-generation engineering technologies.",
  keywords: [
    "Aera TechLabs",
    "Artificial Intelligence",
    "Robotics",
    "Autonomous Systems",
    "Intelligent Software",
    "PulmoGuard",
    "Aeira AI",
  ],
  authors: [{ name: "Aera TechLabs Team" }],
  openGraph: {
    title: "Aera TechLabs — Engineering Intelligent Systems",
    description:
      "Aera TechLabs develops intelligent software, autonomous systems, robotics and next-generation engineering technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-black text-white font-sans antialiased min-h-screen flex flex-col selection:bg-[#00f0ff] selection:text-black">
        <Glow />
        <HudOverlay />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
