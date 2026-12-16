import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Poppins } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { profile } from "@/lib/data";
import { seoDescription, seoKeywords, seoTitle, siteUrl } from "@/lib/seo";
import "./globals.css";

const heading = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const avatar = `https://github.com/${profile.github}.png?size=460`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seoTitle,
  description: seoDescription,
  keywords: seoKeywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: `${profile.name} · Portfolio`,
    title: seoTitle,
    description: seoDescription,
    locale: "en_IN",
    images: [{ url: avatar, width: 460, height: 460, alt: `${profile.name}, Full-Stack Developer` }],
    firstName: profile.firstName,
    lastName: "Moodu",
    username: profile.github,
  },
  twitter: {
    card: "summary",
    title: seoTitle,
    description: seoDescription,
    images: [avatar],
    creator: "@MoodYakub",
  },
  icons: { icon: `https://github.com/${profile.github}.png?size=64` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint so a saved light theme never flashes dark.
const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${heading.variable} ${body.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
