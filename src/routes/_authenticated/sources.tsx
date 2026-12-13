import { createFileRoute } from '@tanstack/react-router';
import { PrivateWorkspace } from '@/components/mizzima/workspace';
import { workspaceQuery } from '@/lib/workspace-query';
import { pageHead } from '@/lib/news';
export const Route = createFileRoute('/_authenticated/sources')({
  head: () => pageHead('Sources and monitoring', 'Manage Mizzima’s supported news feeds and article collection.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceQuery),
  component: () => <PrivateWorkspace view="sources" />,
});