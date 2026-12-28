import { useEffect, useRef, type ReactNode } from "react";

// SSR and the first viewport stay visible even without hydration.
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !window.IntersectionObserver || !el.animate) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches || el.contains(document.activeElement)) return;
      animation = el.animate(
        [
          { opacity: 0, transform: "translateY(20px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 700,
          delay: delay * 1000,
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "backwards",
        },
      );
    });
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    observer.observe(el);
    const stop = () => {
      observer.disconnect();
      animation?.cancel();
    };
    motion.addEventListener("change", stop);
    el.addEventListener("focusin", stop);
    return () => {
      stop();
      motion.removeEventListener("change", stop);
      el.removeEventListener("focusin", stop);
    };
  }, [delay]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
