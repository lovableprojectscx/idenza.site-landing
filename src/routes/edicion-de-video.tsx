import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/ServicePages";
import { serviceHead } from "@/content/service-head";
export const Route = createFileRoute("/edicion-de-video")({
  head: serviceHead("video"),
  component: () => <ServiceLanding id="video" />,
});
