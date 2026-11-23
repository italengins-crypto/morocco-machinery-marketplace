import { useEffect, useState, type FormEvent } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/lib/auth';
import { pageMeta } from '@/lib/meta';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export const Route = createFileRoute('/reset-password')({ head: () => pageMeta('Réinitialiser le mot de passe | ITALENGINS', 'Définissez un nouveau mot de passe pour votre compte ITALENGINS.'), component: ResetPassword });
function ResetPassword() {
  const { user, loading } = useAuth(); const [recovery, setRecovery] = useState(false); const [busy, setBusy] = useState(false); const [done, setDone] = useState(false); const [error, setError] = useState('');
  useEffect(() => { const hash = new URLSearchParams(window.location.hash.slice(1)); if (hash.get('type') === 'recovery') { sessionStorage.setItem('italengins-recovery', '1'); setRecovery(true); } else setRecovery(sessionStorage.getItem('italengins-recovery') === '1'); }, []);
  async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const form = new FormData(e.currentTarget); const password = String(form.get('password')); if (password !== form.get('confirm')) { setError('Les mots de passe ne correspondent pas.'); return; } setBusy(true); const result = await supabase.auth.updateUser({ password }); setBusy(false); if (result.error) setError('Lien expiré ou mot de passe refusé. Demandez un nouveau lien.'); else { sessionStorage.removeItem('italengins-recovery'); setDone(true); } }
  return <section className="mx-auto max-w-md px-4 py-16"><h1 className="text-4xl font-bold uppercase">Nouveau mot de passe</h1>{loading ? <p className="mt-6">Vérification du lien…</p> : done ? <><p className="mt-6 text-success">Votre mot de passe a été mis à jour.</p><Button asChild className="mt-6"><Link to="/auth">Continuer</Link></Button></> : !user || !recovery ? <><p className="mt-6 text-muted-foreground">Lien invalide ou expiré. Demandez un nouveau lien depuis la page de connexion.</p><Button asChild className="mt-6"><Link to="/auth">Connexion</Link></Button></> : <form onSubmit={submit} className="mt-6 space-y-5"><div><Label htmlFor="reset-new">Nouveau mot de passe</Label><Input id="reset-new" name="password" type="password" required minLength={8} autoComplete="new-password" /></div><div><Label htmlFor="reset-confirm">Confirmer le mot de passe</Label><Input id="reset-confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" /></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy} type="submit">Enregistrer le mot de passe</Button></form>}</section>;
}