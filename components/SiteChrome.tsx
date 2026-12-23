import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Shared public-site chrome used by every visitor-facing route. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
