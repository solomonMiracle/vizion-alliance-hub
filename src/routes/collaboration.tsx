import { createFileRoute, redirect } from "@tanstack/react-router";
// The Collaboration page moved to Global Network and Partnerships; keep the old address working.
export const Route = createFileRoute("/collaboration")({
  beforeLoad: () => {
    throw redirect({ to: "/network", statusCode: 301 });
  },
});
