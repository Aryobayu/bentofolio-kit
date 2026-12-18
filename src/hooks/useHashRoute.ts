import { useCallback, useEffect, useState } from "react";

export const ROUTES = [
  "overview",
  "projects",
  "exploration",
  "clients",
  "stack",
] as const;

export type RouteId = (typeof ROUTES)[number];

export function parseRoute(hash: string): RouteId {
  const candidate = hash.replace(/^#\/?/, "").trim();
  return (ROUTES as readonly string[]).includes(candidate)
    ? (candidate as RouteId)
    : "overview";
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteId>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((next: RouteId) => {
    setRoute(next);
    if (parseRoute(window.location.hash) !== next) {
      window.location.hash = `/${next}`;
    }
  }, []);

  return { route, navigate };
}
