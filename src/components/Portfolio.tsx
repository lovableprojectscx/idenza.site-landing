import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { projectIds, type ProjectId } from "@/lib/seo";
import { projects } from "@/lib/projects";

import profile from "@/assets/portfolio/perfil-768.webp";
import portrait from "@/assets/portfolio/perfil-480.webp";
import flowers from "@/assets/portfolio/coleccion-960.webp";
import bouquets from "@/assets/portfolio/coleccion-480.webp";

import flowersMedium from "@/assets/portfolio/coleccion-768.webp";
import rtjMedium from "@/assets/portfolio/rtj-768.webp";

const covers = {
  vadillo: {
    image: profile,
    small: portrait,
    width: 768,
    height: 673,
    alt: "Retrato de Fabio en su perfil de Vadillo Broker",
    caption: "Detalle del perfil · Vadillo Broker",
  },
  miraflores: {
    image: flowers,
    small: bouquets,
    width: 960,
    height: 540,
    alt: "Dos arreglos florales en tonos azules y lilas del catálogo de Miraflores",
    caption: "Lanzamientos especiales · Catálogo de Miraflores",
  },
};
export function ProjectArt({
  id,
  detail = false,
  priority = false,
  directory = false,
}: {
  id: ProjectId;
  detail?: boolean;
  priority?: boolean;
  directory?: boolean;
}) {
  const p =
    (directory || detail) && (id === "miraflores" || id === "vadillo") ? covers[id] : projects[id];
  const medium =
    (detail || directory) && (id === "miraflores" || id === "rtj-maquinarias")
      ? id === "miraflores"
        ? flowersMedium
        : rtjMedium
      : undefined;
  const diagram = id === "max-global";
  return (
    <figure className="min-w-0">
      <div
        className={
          "aspect-video flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-ink/10 " +
          (diagram
            ? "bg-[#e3eee9] [container-type:inline-size] bg-[radial-gradient(#bed3ca_1px,transparent_1px)] bg-size-[16px_16px]"
            : id === "miraflores"
              ? "bg-[#160f11]"
              : id === "vadillo"
                ? "bg-[#0e1826]"
                : "bg-secondary")
        }
      >
        <img
          src={p.image}
          alt={p.alt}
          width={p.width}
          height={p.height}
          decoding={directory || detail ? "async" : undefined}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? "eager" : "lazy"}
          srcSet={
            p.small
              ? [p.small + " 480w", medium && medium + " 768w", p.image + " " + p.width + "w"]
                  .filter(Boolean)
                  .join(", ")
              : undefined
          }
          sizes={
            p.small
              ? detail
                ? "(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 80px), (max-width: 1279px) calc(55vw - 70px), 634px"
                : directory
                  ? "(max-width: 767px) calc(100vw - 48px), (max-width: 1279px) calc(50vw - 58px), 582px"
                  : "(max-width: 767px) 94vw, (max-width: 1279px) 48vw, 580px"
              : undefined
          }
          className={
            diagram
              ? "module-logo w-[56%] bg-white rounded-[2cqw] p-[3cqw] h-auto shadow-sm"
              : "w-full h-full object-contain"
          }
        />
        {diagram && (
          <div className="w-[94%] text-center font-display font-semibold text-white">
            <svg aria-hidden="true" viewBox="0 0 300 27" className="w-full text-[#29674f]">
              <path
                d="M150 0V27M50 27V19Q50 13 56 13H244Q250 13 250 19V27"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="150" cy="13" r="3.5" fill="currentColor" />
            </svg>
            <ul className="grid grid-cols-3 text-[clamp(12px,3.5cqw,24px)] leading-tight">
              {["Gestión comercial", "Catálogo", "Afiliados"].map((label) => (
                <li
                  key={label}
                  className="grid place-items-center mx-[0.8cqw] min-h-[14cqw] rounded-[1.6cqw] bg-[#123c34] px-1 border-t-[0.7cqw] border-amber"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-xs text-[#505763]">{p.caption}</figcaption>
    </figure>
  );
}

export function Portfolio({ only }: { only?: ProjectId }) {
  const ids = only ? [only] : projectIds;
  return (
    <div className="work-list grid grid-cols-1 md:grid-cols-6 gap-x-7 gap-y-12">
      {ids.map((id, i) => {
        const p = projects[id];
        return (
          <Link
            key={id}
            to="/proyectos/$id"
            params={{ id }}
            className={
              "group min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 " +
              (only
                ? "md:col-span-6 grid md:grid-cols-2 gap-7 items-center"
                : i < 2
                  ? "md:col-span-3"
                  : "md:col-span-3 lg:col-span-2")
            }
          >
            <ProjectArt id={id} />
            <div className={only ? "" : "mt-5"}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#885409]">
                {p.headline}
              </p>
              <h3 className="font-display font-medium text-2xl lg:text-3xl tracking-tight my-2">
                {p.name}
              </h3>
              <p className="leading-relaxed text-ink/80">{p.summary}</p>
              <span className="mt-3 inline-flex items-center min-h-11 gap-2 font-medium underline underline-offset-4">
                Ver el caso{" "}
                <span aria-hidden="true" className="text-[#885409]">
                  →
                </span>
              </span>
            </div>
            {!only && <ArrowUpRight className="case-arrow hidden" size={18} aria-hidden="true" />}
          </Link>
        );
      })}
    </div>
  );
}
