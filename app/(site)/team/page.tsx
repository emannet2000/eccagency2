import type { Metadata } from "next";
import { TeamHubPage } from "@/components/pages/TeamPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Our Team" };

export default function TeamRoute() {
  return <TeamHubPage data={getBootstrapData()} />;
}
