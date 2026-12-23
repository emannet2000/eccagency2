import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { getBootstrapData } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "ECC Consulting Agency — Your primary resource to global success" },
};

export default function HomeRoute() {
  return <HomePage data={getBootstrapData()} />;
}
