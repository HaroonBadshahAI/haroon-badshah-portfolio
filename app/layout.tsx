import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "Haroon Badshah — Full Stack & AI Engineer in Dubai, UAE. I design and build intelligent systems that turn ideas into scalable experiences.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.haroonbuilds.com"),
  title: "Haroon Badshah — Full Stack AI Engineer",
  description,
  openGraph: {
    title: "Haroon Badshah — Full Stack AI Engineer",
    description,
    url: "https://www.haroonbuilds.com",
    siteName: "Haroon Badshah",
    type: "website",
    images: [{ url: "/haroon-hero.jpg", width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haroon Badshah — Full Stack AI Engineer",
    description,
    images: ["/haroon-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
