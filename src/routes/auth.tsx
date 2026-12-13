import { useState } from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { lovable } from '@/integrations/lovable';
import { supabase } from '@/integrations/supabase/client';
import { useAuthUser } from '@/components/mizzima/auth-context';
import { pageHead } from '@/lib/news';

export const Route = createFileRoute('/auth')({
  head: () => pageHead('Staff sign-in', 'Secure staff access to Mizzima’s editorial intelligence workspace.'),
  component: AuthPage,
});

function AuthPage() {
  const user = useAuthUser();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function signIn(provider: 'google' | 'lovable') {
    setBusy(true); setError('');
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) throw result.error;
      if (result.redirected) return;
      const { data, error: sessionError } = await supabase.auth.getUser();
      if (sessionError) throw sessionError;
      if (data.user) await navigate({ to: '/newsroom' });
    } catch (e) { setError(e instanceof Error ? e.message : 'Sign-in could not be completed.'); }
    finally { setBusy(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-background px-5 py-10">
    <div className="w-full max-w-sm">
      <Link to="/" className="no-underline"><div className="brand-word">mizzima<span className="text-foreground">.</span></div><div className="brand-caption">AI News Intelligence Hub</div></Link>
      <div className="my-8 border-t" />
      <ShieldCheck className="mb-4 size-7 text-primary" />
      <h1 className="text-2xl font-semibold">Editorial staff access</h1>
      <p className="mb-7 mt-3 text-sm leading-relaxed text-muted-foreground">{user ? 'You’re signed in. Continue to your newsroom.' : 'Sign in with your staff account. Newsroom access requires an assigned editorial role.'}</p>
      {user ? <Button className="w-full" asChild><Link to="/newsroom">Continue to newsroom<ArrowRight /></Link></Button> : <div className="space-y-3">
        <Button className="w-full" variant="outline" disabled={busy} onClick={() => signIn('google')}>Continue with Google</Button>
        <Button className="w-full" disabled={busy} onClick={() => signIn('lovable')}>Sign in with Lovable</Button>
      </div>}
      {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      <Link to="/" className="mt-7 inline-block text-xs text-muted-foreground underline">Return to preview</Link>
    </div>
  </main>;
}