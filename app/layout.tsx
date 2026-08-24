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
  metadataBase: new URL("https://theaera.in"),
  title: {
    default: "Aera TechLabs — Engineering Intelligent Systems",
    template: "%s | Aera TechLabs",
  },
  description:
    "Aera TechLabs is a technology and innovation company engineering intelligent software, autonomous robotics, bio-mechatronics, and artificial intelligence systems.",
  keywords: [
    "Aera Techlabs",
    "Aera Tech Labs",
    "Aera Systems",
    "Aera",
    "theaera.in",
    "Aeira AI",
    "Aera Respiratory Sensor",
    "Aera LifeGuard",
    "Aera Vea",
    "Aera Office",
    "Autonomous Robotics",
    "Deep Tech Engineering",
    "AI Systems Architecture",
    "Adithyan V B",
    "Hiba K V",
  ],
  authors: [{ name: "Aera TechLabs", url: "https://theaera.in" }],
  creator: "Aera TechLabs",
  publisher: "Aera TechLabs",
  alternates: {
    canonical: "https://theaera.in",
  },
  openGraph: {
    title: "Aera TechLabs — Engineering Intelligent Systems",
    description:
      "Aera TechLabs develops intelligent software, autonomous systems, robotics, and next-generation engineering technologies.",
    url: "https://theaera.in",
    siteName: "Aera TechLabs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aera TechLabs — Engineering Intelligent Systems",
    description:
      "Aera TechLabs develops intelligent software, autonomous systems, robotics, and next-generation engineering technologies.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aera TechLabs",
  url: "https://theaera.in",
  logo: "https://theaera.in/favicon.ico",
  description:
    "Aera TechLabs develops intelligent software, autonomous systems, robotics and next-generation engineering technologies.",
  founder: {
    "@type": "Person",
    name: "Adithyan V B",
    jobTitle: "Founder & Chief Systems Innovation Officer",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "aeratl.team@gmail.com",
    contactType: "Customer Support",
  },
  sameAs: ["https://github.com/aeratl"],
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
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
