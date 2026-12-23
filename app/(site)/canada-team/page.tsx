import type { Metadata } from "next";
import { TeamPage } from "@/components/pages/TeamPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Canada Team" };

export default function CanadaTeamRoute() {
  return <TeamPage group="canada" data={getBootstrapData()} />;
}
