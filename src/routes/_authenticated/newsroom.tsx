import { createFileRoute } from '@tanstack/react-router';
import { PrivateWorkspace } from '@/components/mizzima/workspace';
import { workspaceQuery } from '@/lib/workspace-query';
import { pageHead } from '@/lib/news';
export const Route = createFileRoute('/_authenticated/newsroom')({
  head: () => pageHead('Newsroom overview', 'Your authenticated Myanmar news and editorial intelligence overview.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceQuery),
  component: () => <PrivateWorkspace view="dashboard" />,
});