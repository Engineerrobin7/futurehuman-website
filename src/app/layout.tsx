import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const instrument = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const title = "Futurehuman — The AI That Remembers and Acts.";
const description =
  "An AI that builds a searchable memory of your work, transforms it into actionable intelligence and takes action on your behalf";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Futurehuman",
  keywords: [
    "Futurehuman",
    "searchable memory",
    "meeting notes",
    "meeting preparation",
    "follow-ups",
    "routines",
    "Smartband",
  ],
  openGraph: {
    title,
    description,
    siteName: "Futurehuman",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fffdf5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen bg-smoke text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
