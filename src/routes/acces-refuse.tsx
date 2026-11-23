import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { ShieldAlert } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { pageMeta } from '@/lib/meta';
import { Button } from '@/components/ui/button';
export const Route = createFileRoute('/acces-refuse')({ head: () => pageMeta('Accès réservé | ITALENGINS', 'L’administration est réservée aux comptes autorisés.'), component: AccessDenied });
function AccessDenied() { const client = useQueryClient(); const navigate = useNavigate(); async function logout() { await client.cancelQueries(); client.clear(); await supabase.auth.signOut(); await navigate({ to: '/auth', replace: true }); } return <section className="mx-auto max-w-xl px-4 py-20"><ShieldAlert className="size-10" /><h1 className="mt-5 text-4xl font-bold uppercase">Accès réservé</h1><p className="mt-5 text-muted-foreground">Votre compte ne dispose pas des droits d’administration ITALENGINS.</p><div className="mt-7 flex flex-wrap gap-3"><Button asChild><Link to="/">Retour à l’accueil</Link></Button><Button variant="outline" onClick={logout}>Changer de compte</Button></div></section>; }