import type { Metadata } from "next";
import { CeoPage } from "@/components/pages/CeoPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Message from the CEO" };

export default function CeoRoute() {
  return <CeoPage data={getBootstrapData()} />;
}
