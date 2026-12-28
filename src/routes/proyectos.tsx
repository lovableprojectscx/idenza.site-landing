import { NotFoundComponent } from "@/components/NotFound";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/proyectos")({
  notFoundComponent: NotFoundComponent,
  component: () => <Outlet />,
});
