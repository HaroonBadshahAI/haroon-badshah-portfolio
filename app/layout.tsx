import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const description =
  "Haroon Badshah — Full Stack & AI Engineer in Dubai, UAE. Founder of Axon Stream AI. I design and build intelligent systems that turn ideas into scalable experiences.";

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
    <html lang="en" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
