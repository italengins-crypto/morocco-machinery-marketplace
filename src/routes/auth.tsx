import { useEffect, useState, type FormEvent } from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { LockKeyhole } from 'lucide-react';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { useAuth } from '@/lib/auth';
import { pageMeta } from '@/lib/meta';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export const Route = createFileRoute('/auth')({ head: () => pageMeta('Connexion | ITALENGINS', 'Connectez-vous à votre compte ITALENGINS.'), component: AuthPage });
function AuthPage() {
  const { user, loading } = useAuth(); const navigate = useNavigate(); const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login'); const [busy, setBusy] = useState(false); const [message, setMessage] = useState(''); const [error, setError] = useState('');
  useEffect(() => { if (user && !loading) void navigate({ to: '/admin', replace: true }); }, [user, loading, navigate]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError(''); setMessage(''); const form = new FormData(e.currentTarget); const email = String(form.get('email') ?? '').trim(); const password = String(form.get('password') ?? '');
    try {
      const result = mode === 'signup' ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } }) : mode === 'forgot' ? await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` }) : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if (mode === 'signup') setMessage('Consultez votre email pour confirmer votre compte. La création d’un compte ne donne pas accès à l’administration.');
      else if (mode === 'forgot') setMessage('Si ce compte existe, un lien de réinitialisation vous a été envoyé.');
      else await navigate({ to: '/admin', replace: true });
    } catch (err) { setError(err instanceof Error ? err.message : 'Connexion impossible.'); } finally { setBusy(false); }
  }
  async function social(provider: 'google' | 'lovable') { setBusy(true); setError(''); try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` }); if (result.error) throw result.error; if (!result.redirected) await navigate({ to: '/admin', replace: true }); } catch { setError('Connexion impossible. Veuillez réessayer.'); } finally { setBusy(false); } }
  return <section className="mx-auto max-w-md px-4 py-14"><LockKeyhole className="mb-5 size-9" /><p className="text-sm text-muted-foreground">ITALENGINS</p><h1 className="mt-2 text-4xl font-bold uppercase">{mode === 'signup' ? 'Créer un compte' : mode === 'forgot' ? 'Mot de passe oublié' : 'Connexion'}</h1><form onSubmit={submit} className="mt-8 space-y-5"><div><Label htmlFor="auth-email">Email</Label><Input id="auth-email" type="email" name="email" required autoComplete="email" className="mt-2 h-11" /></div>{mode !== 'forgot' && <div><Label htmlFor="auth-password">Mot de passe</Label><Input id="auth-password" type="password" name="password" required minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} className="mt-2 h-11" /></div>}{error && <p role="alert" className="text-sm text-destructive">{error}</p>}{message && <p role="status" className="text-sm text-success">{message}</p>}<Button type="submit" disabled={busy} className="h-11 w-full">{busy ? 'Veuillez patienter…' : mode === 'signup' ? 'Créer mon compte' : mode === 'forgot' ? 'Envoyer le lien' : 'Se connecter'}</Button></form>
    {mode !== 'forgot' && <div className="mt-6 space-y-3"><Button variant="outline" disabled={busy} className="h-11 w-full" onClick={() => social('google')}><svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continuer avec Google</Button><Button variant="outline" disabled={busy} className="h-11 w-full" onClick={() => social('lovable')}><LovableMark />Continuer avec Lovable</Button></div>}
    <div className="mt-6 flex flex-wrap justify-between gap-2"><Button variant="ghost" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMessage(''); setError(''); }}>{mode === 'login' ? 'Créer un compte' : 'Revenir à la connexion'}</Button>{mode === 'login' && <Button variant="ghost" onClick={() => { setMode('forgot'); setMessage(''); setError(''); }}>Mot de passe oublié ?</Button>}</div><Button asChild variant="link" className="mt-3"><Link to="/">Retour à l’accueil</Link></Button>
  </section>;
}