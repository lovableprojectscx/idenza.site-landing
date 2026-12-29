import { NotFoundComponent } from "@/components/NotFound";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  notFoundComponent: NotFoundComponent,
  component: () => <Outlet />,
});
