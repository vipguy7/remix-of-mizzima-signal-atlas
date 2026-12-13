import { createFileRoute } from '@tanstack/react-router';
import { PrivateWorkspace } from '@/components/mizzima/workspace';
import { workspaceQuery } from '@/lib/workspace-query';
import { pageHead } from '@/lib/news';
export const Route = createFileRoute('/_authenticated/settings')({
  head: () => pageHead('Workspace settings', 'Configure Mizzima’s editorial workspace and Telegram alert destination.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceQuery),
  component: () => <PrivateWorkspace view="settings" />,
});