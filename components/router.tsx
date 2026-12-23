"use client";

import NextLink from "next/link";
import { usePathname, useRouter as useNextRouter } from "next/navigation";
import {
  useCallback,
  useMemo,
  useSyncExternalStore,
  type ComponentProps,
} from "react";

export interface AppLocation {
  pathname: string;
  search: string;
  hash: string;
}

interface RouterContextValue {
  location: AppLocation;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const listeners = new Set<() => void>();
let historyPatched = false;

function notify() {
  for (const listener of listeners) listener();
}

function ensureHistoryPatched() {
  if (historyPatched || typeof window === "undefined") return;
  historyPatched = true;

  for (const method of ["pushState", "replaceState"] as const) {
    const original = window.history[method].bind(window.history);
    window.history[method] = function patchedHistoryMethod(
      this: History,
      ...args: Parameters<History["pushState"]>
    ) {
      const result = original(...args);
      queueMicrotask(notify);
      return result;
    } as History[typeof method];
  }
}

function subscribe(listener: () => void) {
  ensureHistoryPatched();
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  window.addEventListener("hashchange", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
    window.removeEventListener("hashchange", listener);
  };
}

function getSnapshot() {
  return `${window.location.search}\u0000${window.location.hash}`;
}

function getServerSnapshot() {
  return "\u0000";
}

/**
 * Next.js App Router adapter that keeps the simple `location`/`navigate`
 * surface used across the site while delegating real routing to Next.js.
 */
export function useRouter(): RouterContextValue {
  const pathname = usePathname() || "/";
  const nextRouter = useNextRouter();
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [search, hash] = useMemo(() => {
    const separator = snapshot.indexOf("\u0000");
    return [snapshot.slice(0, separator), snapshot.slice(separator + 1)];
  }, [snapshot]);

  const location = useMemo<AppLocation>(
    () => ({ pathname, search, hash }),
    [pathname, search, hash],
  );

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      if (options?.replace) nextRouter.replace(to);
      else nextRouter.push(to);
    },
    [nextRouter],
  );

  return useMemo(() => ({ location, navigate }), [location, navigate]);
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

export function Link({ href, ...rest }: LinkProps) {
  return <NextLink href={href} {...rest} />;
}
