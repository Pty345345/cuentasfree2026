import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type BackToTopButtonProps = {
  /** Adds extra bottom space to avoid overlapping other floating buttons (e.g. Telegram). */
  bottomOffsetClassName?: string;
};

function getPrefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

export default function BackToTopButton({ bottomOffsetClassName }: BackToTopButtonProps) {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [isLongPage, setIsLongPage] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getPrefersReducedMotion());

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;

    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mq.matches);

    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const recomputeLong = useMemo(() => {
    return () => {
      const doc = document.documentElement;
      const longEnough = doc.scrollHeight > window.innerHeight * 1.8;
      setIsLongPage(longEnough);
    };
  }, []);

  useEffect(() => {
    // Recompute on route changes + resize.
    const id = window.setTimeout(recomputeLong, 0);
    window.addEventListener("resize", recomputeLong, { passive: true } as any);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("resize", recomputeLong as any);
    };
  }, [pathname, recomputeLong]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setVisible(y > 520);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (!isLongPage) return null;

  return (
    <Button
      type="button"
      size="icon"
      variant="default"
      onClick={() => {
        const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";
        window.scrollTo({ top: 0, behavior });
      }}
      className={cn(
        "fixed right-4 sm:right-5 z-50 h-12 w-12 rounded-full border shadow-xl transition-all duration-200",
        "border-primary/25 bg-primary text-primary-foreground shadow-[0_16px_44px_-26px_hsl(var(--foreground)/0.45)]",
        "hover:shadow-[0_24px_60px_-30px_hsl(var(--foreground)/0.55)] hover:-translate-y-0.5",
        "active:translate-y-0 active:scale-[0.98]",
        visible
          ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
          : "pointer-events-none opacity-0 translate-y-2 scale-95",
        bottomOffsetClassName ?? "bottom-4 sm:bottom-5",
      )}
      aria-label="Volver arriba"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  );
}
