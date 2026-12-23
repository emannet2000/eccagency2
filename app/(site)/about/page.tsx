import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = { title: "About ECC" };

export default function AboutRoute() {
  return <AboutPage />;
}
