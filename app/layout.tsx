import type { Metadata } from "next";
import { Playfair_Display, Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { Glow } from "@/components/ui/Glow";
import { HudOverlay } from "@/components/ui/HudOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Intro } from "@/components/ui/Intro";

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theaera.in"),
  title: {
    default: "Aera | Aera TechLabs - Engineering Intelligent Systems",
    template: "%s | Aera",
  },
  description:
    "Aera - a deep-tech company building intelligent software, autonomous robots, and AI systems that solve real-world problems. Visit theaera.in.",
  keywords: [
    "Aera",
    "the Aera",
    "Aera Techlabs",
    "Aera Tech Labs",
    "Aera TechLabs",
    "Aera Systems",
    "theaera.in",
    "theaera",
    "Aeira AI",
    "Aera Drape",
    "AI virtual trial room",
    "body scan AI",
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
  applicationName: "Aera",
  creator: "Aera TechLabs",
  publisher: "Aera TechLabs",
  alternates: {
    canonical: "https://theaera.in",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "icon", url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  verification: {
    google: "REPLACE_WITH_GOOGLE_VERIFICATION_CODE",
    other: {
      "msvalidate.01": "REPLACE_WITH_BING_VERIFICATION_CODE",
    },
  },
  openGraph: {
    title: "Aera | Aera TechLabs - Engineering Intelligent Systems",
    description:
      "Aera develops intelligent software, autonomous systems, robotics, and next-generation engineering technologies.",
    url: "https://theaera.in",
    siteName: "Aera TechLabs",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://theaera.in/icon-512.png",
        width: 512,
        height: 512,
        alt: "Aera TechLabs logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aera | Aera TechLabs - Engineering Intelligent Systems",
    description:
      "Aera develops intelligent software, autonomous systems, robotics, and next-generation engineering technologies.",
    images: ["https://theaera.in/icon-512.png"],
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
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://theaera.in/#organization",
      name: "Aera",
      alternateName: ["Aera TechLabs", "Aera Systems", "Aera Tech Labs", "The Aera"],
      url: "https://theaera.in",
      logo: "https://theaera.in/icon-512.png",
      description:
        "Aera (Aera TechLabs) develops intelligent software, autonomous systems, robotics and next-generation engineering technologies.",
      founder: {
        "@type": "Person",
        name: "Adithyan V B",
        jobTitle: "Founder & Chief Systems Innovation Officer",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "aera.team@gmail.com",
        contactType: "Customer Support",
      },
      sameAs: [
        "https://github.com/aeratl",
        "https://www.instagram.com/theaera.in",
        "https://www.linkedin.com/company/aera-techlabs/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://theaera.in/#website",
      url: "https://theaera.in",
      name: "Aera",
      alternateName: "Aera TechLabs",
      publisher: {
        "@id": "https://theaera.in/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} ${fraunces.variable} dark scroll-smooth`}
    >
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-black text-white font-sans antialiased min-h-screen flex flex-col selection:bg-white selection:text-black">
        <Intro />
        <ScrollProgress />
        <Glow />
        <HudOverlay />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
