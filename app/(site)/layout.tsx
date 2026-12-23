import type { ReactNode } from "react";
import { SiteChrome } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
