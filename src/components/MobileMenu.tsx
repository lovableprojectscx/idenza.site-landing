import { publicLink } from "@/lib/publicLink";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  links: { href: string; label: string }[];
  light: boolean;
  ctaLabel?: string;
};

export function MobileMenu({
  open,
  setOpen,
  links,
  light,
  ctaLabel = "Formulario de diagnóstico",
}: Props) {
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const wide = matchMedia("(min-width: 80rem)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [setOpen]);
  return (
    <div
      className="xl:hidden shrink-0"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={toggle}
        aria-controls="menu-movil"
        aria-expanded={open}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className={`grid place-items-center size-11 -mr-2 ${light ? "text-white" : "text-foreground"}`}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav
        id="menu-movil"
        aria-label="Navegación móvil"
        hidden={!open}
        className="absolute top-full inset-x-0 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain px-6 py-5 bg-background text-foreground border-t border-border shadow-xl"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={publicLink(link.href)}
            onClick={() => setOpen(false)}
            className="flex min-h-12 items-center font-medium text-lg"
          >
            {link.label}
          </a>
        ))}
        <Link
          to="/diagnostico"
          onClick={() => setOpen(false)}
          className="btn-amber mt-3 w-full text-center"
        >
          {ctaLabel}
        </Link>
      </nav>
    </div>
  );
}
