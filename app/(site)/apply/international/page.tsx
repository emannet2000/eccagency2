import type { Metadata } from "next";
import { ApplyFormPage } from "@/components/pages/ApplyPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "International Application" };

export default function InternationalApplicationRoute() {
  return <ApplyFormPage type="international" data={getBootstrapData()} />;
}
