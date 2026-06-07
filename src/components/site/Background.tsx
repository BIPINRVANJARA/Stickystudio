import { useEffect, useRef } from "react";
import collageUrl from "@/assets/collage-bg.jpg";

export function Background() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!ref.current) return;
        const y = window.scrollY * 0.4;
        ref.current.style.transform = `translate3d(0, ${y * -1}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base tinted gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 15% 10%, oklch(0.92 0.08 50 / 0.7), transparent 60%), radial-gradient(50% 50% at 90% 20%, oklch(0.88 0.1 295 / 0.55), transparent 60%), radial-gradient(60% 60% at 80% 90%, oklch(0.9 0.1 165 / 0.5), transparent 60%), radial-gradient(50% 50% at 10% 95%, oklch(0.93 0.13 95 / 0.55), transparent 60%), oklch(0.972 0.018 85)",
        }}
      />
      {/* sticker collage layer, parallaxed */}
      <div
        ref={ref}
        className="absolute -inset-[10%] drift"
        style={{
          backgroundImage: `url(${collageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.32,
          mixBlendMode: "multiply",
        }}
      />
      {/* grain */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.4 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          opacity: 0.07,
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
}
