import type { Metadata } from "next";
import { DestinationsPage } from "@/components/pages/DestinationsPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "International Schools" };

export default function InternationalSchoolsRoute() {
  return <DestinationsPage kind="international" data={getBootstrapData()} />;
}
