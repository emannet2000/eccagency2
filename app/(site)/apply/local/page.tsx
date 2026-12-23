import type { Metadata } from "next";
import { ApplyFormPage } from "@/components/pages/ApplyPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Domestic Application" };

export default function DomesticApplicationRoute() {
  return <ApplyFormPage type="local" data={getBootstrapData()} />;
}
