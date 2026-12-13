import { queryOptions } from '@tanstack/react-query';
import { getWorkspace } from './news.functions';
export const workspaceQuery = queryOptions({queryKey:['newsroom'],queryFn:()=>getWorkspace(),staleTime:30000});
