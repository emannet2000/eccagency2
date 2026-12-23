import type { Metadata } from "next";
import { PartnersPage } from "@/components/pages/PartnersPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Service Partners" };

export default function PartnersRoute() {
  return <PartnersPage data={getBootstrapData()} />;
}
