import type { Metadata } from "next";
import { AdminPage } from "@/components/pages/AdminPage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Team dashboard | ECC Consulting Agency" },
  robots: { index: false, follow: false },
};

export default function AdminRoute() {
  return <AdminPage />;
}
