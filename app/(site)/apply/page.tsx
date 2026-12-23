import type { Metadata } from "next";
import { ApplyLandingPage } from "@/components/pages/ApplyPage";

export const metadata: Metadata = { title: "Apply" };

export default function ApplyRoute() {
  return <ApplyLandingPage />;
}
