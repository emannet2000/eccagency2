import type { Metadata } from "next";
import { DestinationsPage } from "@/components/pages/DestinationsPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Domestic Schools" };

export default function DomesticSchoolsRoute() {
  return <DestinationsPage kind="domestic" data={getBootstrapData()} />;
}
