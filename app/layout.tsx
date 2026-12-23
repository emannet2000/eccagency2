import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./original-theme.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://eccagency.com"),
  title: {
    default: "ECC Agency — Your primary resource to global success",
    template: "%s | ECC Consulting Agency",
  },
  description:
    "ECC Consulting Agency is an ICEF-accredited education consulting and student placement firm in Calgary and Chestermere, Alberta — helping international students, permanent residents and Canadian citizens plan for a better future.",
  keywords: [
    "ECC Consulting Agency",
    "study in Canada",
    "education consultant Calgary",
    "international student visa",
    "student placement Canada",
    "student loans and grants",
  ],
  openGraph: {
    title: "ECC Consulting Agency — Helping students plan for a better future",
    description:
      "Education consulting and student placement for international students, permanent residents and Canadian citizens.",
    type: "website",
    images: ["/media/brand/hero-students.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b2239",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
