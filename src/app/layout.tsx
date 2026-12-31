import type { Metadata } from "next";
import { Roboto, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { BASE_PATH } from "@/lib/basePath";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Recapex | WE MAKE DIGITAL HAPPEN",
  description:
    "RECAPEX is a partner to owners and management of companies wanting to realise opportunities created by technology and digital change.",
  openGraph: {
    title: "Recapex | WE MAKE DIGITAL HAPPEN",
    description:
      "RECAPEX is a partner to owners and management of companies wanting to realise opportunities created by technology and digital change.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} ${playfair.variable}`}>
      <body className="antialiased">
        {children}
        <Script src={`${BASE_PATH}/analytics.js`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
