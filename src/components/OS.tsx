"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useOS, idForRoute, activeRoute } from "@/lib/os";
import Desktop from "@/components/Desktop";
import Phone from "@/components/Phone";
import SeoContent from "@/components/SeoContent";

function useIsMobile() {
  const [mobile, setMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return mobile;
}

export default function OS({ slug = [] }: { slug?: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const theme = useOS((s) => s.theme);
  const lang = useOS((s) => s.lang);
  const hydratedRoute = useRef(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const windows = useOS((s) => s.windows);
  const open = useOS((s) => s.open);
  const closeAll = useOS((s) => s.closeAll);
  const current = activeRoute(windows);

  /* URL -> windows (deep links + browser back/forward) */
  useEffect(() => {
    const id = idForRoute(pathname);
    if (id && pathname !== current) {
      open(id);
      hydratedRoute.current = false;
      return;
    }
    if (pathname === "/" && current !== "/") {
      closeAll();
      return;
    }
    hydratedRoute.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /* windows -> URL (topmost window defines the address) */
  useEffect(() => {
    if (!hydratedRoute.current) {
      if (current === pathname) hydratedRoute.current = true;
      return;
    }
    if (current !== window.location.pathname) {
      router.push(current, { scroll: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  /* Esc closes the topmost visible window */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const ws = useOS.getState().windows.filter((w) => !w.min);
      if (!ws.length) return;
      const top = ws.reduce((a, b) => (a.z > b.z ? a : b));
      useOS.getState().close(top.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (isMobile === null) {
    return <SeoContent slug={slug} />;
  }
  return (
    <MotionConfig reducedMotion="user">
      <div data-theme={theme} className="portfolio-theme">
        {isMobile ? <Phone /> : <Desktop />}
      </div>
    </MotionConfig>
  );
}
