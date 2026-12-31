import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/ServicePages";
import { serviceHead } from "@/content/service-head";
export const Route = createFileRoute("/identidad-visual")({
  head: serviceHead("identidad"),
  component: () => <ServiceLanding id="identidad" />,
});
