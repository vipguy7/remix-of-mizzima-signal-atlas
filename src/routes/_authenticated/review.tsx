import { createFileRoute } from '@tanstack/react-router';
import { PrivateWorkspace } from '@/components/mizzima/workspace';
import { workspaceQuery } from '@/lib/workspace-query';
import { pageHead } from '@/lib/news';
export const Route = createFileRoute('/_authenticated/review')({
  head: () => pageHead('Editorial queue', 'Verify, approve, or reject collected reporting in Mizzima’s editorial queue.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceQuery),
  component: () => <PrivateWorkspace view="review" />,
});