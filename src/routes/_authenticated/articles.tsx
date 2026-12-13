import { createFileRoute } from '@tanstack/react-router';
import { PrivateWorkspace } from '@/components/mizzima/workspace';
import { workspaceQuery } from '@/lib/workspace-query';
import { pageHead } from '@/lib/news';
export const Route = createFileRoute('/_authenticated/articles')({
  head: () => pageHead('News feed', 'Search and review reporting collected from Mizzima’s monitored news sources.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceQuery),
  component: () => <PrivateWorkspace view="articles" />,
});