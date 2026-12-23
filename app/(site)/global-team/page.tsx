import type { Metadata } from "next";
import { TeamPage } from "@/components/pages/TeamPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Global Team" };

export default function GlobalTeamRoute() {
  return <TeamPage group="global" data={getBootstrapData()} />;
}
