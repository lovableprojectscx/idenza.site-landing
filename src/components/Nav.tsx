import { publicLink } from "@/lib/publicLink";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
export function Nav({ onPaper = false }: { onPaper?: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const darkText = onPaper || solid || open;
  const links = [
    { href: "/#metodo", label: "Método" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/servicios", label: "Servicios" },
    { href: "/fundador", label: "El fundador" },
    { href: "/blog", label: "Blog" },
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[height] duration-200 motion-reduce:transition-none ${
        solid || open
          ? "bg-background backdrop-blur-md border-b border-border/40 h-16"
          : "bg-transparent h-20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 h-full flex items-center justify-between">
        <Link to="/" aria-label="IDENZA — Inicio">
          <Logo light={!darkText} />
        </Link>
        <nav aria-label="Principal" className="hidden lg:flex items-center gap-9 text-sm">
          {links.map((l) =>
            l.href.startsWith("/#") ? (
              <a
                key={l.href}
                href={publicLink(l.href)}
                className={`${
                  darkText
                    ? "text-foreground/75 hover:text-foreground"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                className={`${
                  darkText
                    ? "text-foreground/75 hover:text-foreground"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>
        <Link
          to="/diagnostico"
          className={`hidden lg:inline-flex text-sm border-b pb-0.5 ${
            darkText
              ? "text-foreground/80 hover:text-foreground border-foreground/30 hover:border-foreground"
              : "text-white/80 hover:text-white border-white/30 hover:border-white"
          }`}
        >
          {onPaper ? "Ver diagnóstico" : "Formulario de diagnóstico"}
        </Link>
        <MobileMenu open={open} setOpen={setOpen} links={links} light={!darkText} />
      </div>
    </header>
  );
}
