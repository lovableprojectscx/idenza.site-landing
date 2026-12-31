import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/ServicePages";
import { serviceHead } from "@/content/service-head";
export const Route = createFileRoute("/tiendas-online")({
  head: serviceHead("tienda"),
  component: () => <ServiceLanding id="tienda" />,
});
