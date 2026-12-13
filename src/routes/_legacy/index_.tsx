import { createFileRoute, redirect } from '@tanstack/react-router';
import { pageHead } from '@/lib/news';
export const Route = createFileRoute('/_legacy/index_')({
  head: () => pageHead('Open intelligence overview', 'Open the Mizzima intelligence overview.'),
  beforeLoad: () => { throw redirect({ to: '/', replace: true }); },
});