import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/src/features/home/pages/HomePage";

export const Route = createFileRoute("/" as any)({
  component: HomePage,
});
