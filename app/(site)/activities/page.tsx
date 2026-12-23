import type { Metadata } from "next";
import { ActivitiesPage } from "@/components/pages/ActivitiesPage";

export const metadata: Metadata = { title: "Activities" };

export default function ActivitiesRoute() {
  return <ActivitiesPage />;
}
