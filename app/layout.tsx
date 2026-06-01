import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "./_components/Nav";
import Footer from "./_components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danisa.co.uk"),
  title: {
    default: "Daniel Isa — Software Engineer",
    template: "%s — Daniel Isa",
  },
  description:
    "Portfolio of Daniel Isa, a full-stack software engineer specialising in cloud infrastructure, AWS, and AI tooling.",
  openGraph: {
    type: "website",
    siteName: "Daniel Isa",
    title: "Daniel Isa — Software Engineer",
    description:
      "Portfolio of Daniel Isa, a full-stack software engineer specialising in cloud infrastructure, AWS, and AI tooling.",
    url: "/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Daniel Isa — Software Engineer" }],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
