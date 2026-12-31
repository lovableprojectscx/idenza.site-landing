import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/ServicePages";
import { serviceHead } from "@/content/service-head";
export const Route = createFileRoute("/diseno-grafico")({
  head: serviceHead("grafico"),
  component: () => <ServiceLanding id="grafico" />,
});
