import type { Metadata } from "next";
import { TestimonialsPage } from "@/components/pages/TestimonialsPage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Testimonials" };

export default function TestimonialsRoute() {
  return <TestimonialsPage data={getBootstrapData()} />;
}
