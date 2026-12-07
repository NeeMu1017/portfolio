import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "@/data/profile";
import SmoothScroll from "@/components/SmoothScroll";
import SceneLoader from "@/components/three/SceneLoader";
import "./globals.css";

// Self-hosted fonts from @fontsource (no Google Fonts call at build time)
const sans = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space",
  weight: "300 700",
  display: "swap",
});
const serif = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  weight: "400",
  display: "swap",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jet",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.site.url),
  title: `${profile.name} — ${profile.title}`,
  description: profile.site.description,
  keywords: [
    "Nirmal Patel",
    "Physics graduate",
    "Full Stack Developer",
    "Surat",
    "Data",
    "Next.js",
    "React",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: `${profile.name} — Portfolio`,
    description: profile.site.description,
    siteName: profile.name,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Portfolio`,
    description: profile.site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ddd6fe",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-screen">
        {/* Adds .js-motion before paint so reveal targets start hidden only when JS runs */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')",
          }}
        />
        <SceneLoader />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
