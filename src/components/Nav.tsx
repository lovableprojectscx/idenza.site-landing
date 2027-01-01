import { publicLink } from "@/lib/publicLink";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
export function Nav({
  onPaper = false,
  legacyPaper = false,
  projectsHref = "/proyectos",
}: {
  onPaper?: boolean;
  legacyPaper?: boolean;
  projectsHref?: "/proyectos" | "/#proyectos";
}) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const darkText = onPaper || legacyPaper || solid || open;
  const ctaLabel = legacyPaper
    ? "Solicitar diagnóstico"
    : onPaper
      ? "Ver diagnóstico"
      : "Formulario de diagnóstico";
  const links = [
    { href: "/#metodo", label: "Método" },
    { href: projectsHref, label: "Proyectos" },
    { href: "/servicios", label: "Servicios" },
    { href: "/fundador", label: "El fundador" },
    { href: "/blog", label: "Blog" },
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[height] duration-200 motion-reduce:transition-none ${
        solid || open
          ? `${legacyPaper ? "bg-background/80" : "bg-background"} backdrop-blur-md border-b border-border/40 h-16`
          : "bg-transparent h-20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 h-full flex items-center justify-between gap-4">
        <Link to="/" aria-label="IDENZA — Inicio" className="flex shrink-0 min-h-11 items-center">
          <Logo light={!darkText} />
        </Link>
        <nav
          aria-label="Principal"
          className={`hidden xl:flex shrink-0 items-center gap-9 text-sm whitespace-nowrap ${legacyPaper ? "font-medium" : ""}`}
        >
          {links.map((l) =>
            l.href.startsWith("/#") ? (
              <a
                key={l.href}
                href={publicLink(l.href)}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center ${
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
                className={`inline-flex min-h-11 min-w-11 items-center justify-center ${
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
          className={`hidden xl:inline-flex shrink-0 min-h-11 items-center whitespace-nowrap text-sm border-b pb-0.5 ${legacyPaper ? "font-medium" : ""} ${
            darkText
              ? "text-foreground/80 hover:text-foreground border-foreground/30 hover:border-foreground"
              : "text-white/80 hover:text-white border-white/30 hover:border-white"
          }`}
        >
          {ctaLabel}
        </Link>
        <MobileMenu
          open={open}
          setOpen={setOpen}
          links={links}
          light={!darkText}
          ctaLabel={legacyPaper ? ctaLabel : undefined}
        />
      </div>
    </header>
  );
}
