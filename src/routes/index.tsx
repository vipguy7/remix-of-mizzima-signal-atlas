import { createFileRoute } from "@tanstack/react-router";
import { PublicOverview } from '@/components/mizzima/workspace';
import { pageHead } from '@/lib/news';
export const Route = createFileRoute("/")({
  head: () => pageHead('Intelligence overview', 'Mizzima’s Myanmar-focused news intelligence and editorial workspace.'),
  component: PublicOverview,
});
