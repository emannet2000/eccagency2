import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackPage } from "@/components/pages/TrackPage";

export const metadata: Metadata = { title: "Track your application" };

export default function TrackRoute() {
  return (
    <Suspense fallback={<div className="section section-cream" aria-busy="true" />}>
      <TrackPage />
    </Suspense>
  );
}
