import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/ServicePages";
import { serviceHead } from "@/content/service-head";
export const Route = createFileRoute("/web-de-servicios")({
  head: serviceHead("web"),
  component: () => <ServiceLanding id="web" />,
});
