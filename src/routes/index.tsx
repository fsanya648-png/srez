import { createFileRoute } from "@tanstack/react-router";
import { ClipperApp } from "@/components/clipper/shell";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <ClipperApp />;
}
