import type { Metadata } from "next";
import { TeamPage } from "@/components/pages/TeamPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Leadership Team" };

export default function LeadershipRoute() {
  return <TeamPage group="leadership" data={getBootstrapData()} />;
}
