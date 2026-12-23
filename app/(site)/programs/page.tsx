import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgramsPage } from "@/components/pages/ProgramsPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Programs" };

export default function ProgramsRoute() {
  return (
    <Suspense fallback={<div className="section section-cream" aria-busy="true" />}>
      <ProgramsPage data={getBootstrapData()} />
    </Suspense>
  );
}
