import { useState } from 'react';
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, LogOut, ClipboardList, Truck, Folder, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { pageMeta } from '@/lib/meta';
import { AVAILABILITY_LABEL, formatPrice } from '@/lib/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { EquipmentEditor } from '@/components/admin/EquipmentEditor';
import { RequestManager } from '@/components/admin/RequestManager';
import { CategoryManager } from '@/components/admin/CategoryManager';
import { ContentManager } from '@/components/admin/ContentManager';

export const Route = createFileRoute('/_authenticated/admin')({
  head: () => pageMeta('Administration | ITALENGINS', 'Gestion des équipements, demandes et contenus ITALENGINS.'),
  beforeLoad: async ({ context }) => {
    const { data, error } = await supabase.rpc('has_role', { _user_id: context.user.id, _role: 'admin' });
    if (error || !data) throw redirect({ to: '/acces-refuse' });
  },
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate(); const client = useQueryClient();
  async function logout() { await client.cancelQueries(); client.clear(); await supabase.auth.signOut(); await navigate({ to: '/auth', replace: true }); }
  return <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><div className="mb-8 flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-muted-foreground">ITALENGINS</p><h1 className="text-4xl font-bold uppercase">Administration</h1></div><Button variant="outline" onClick={logout}><LogOut /> Se déconnecter</Button></div>
    <Tabs defaultValue="requests"><TabsList className="mb-8 flex h-auto w-full flex-wrap justify-start gap-1 bg-secondary p-1"><TabsTrigger value="requests"><ClipboardList className="mr-2 size-4" />Demandes</TabsTrigger><TabsTrigger value="equipment"><Truck className="mr-2 size-4" />Équipements</TabsTrigger><TabsTrigger value="categories"><Folder className="mr-2 size-4" />Catégories</TabsTrigger><TabsTrigger value="content"><FileText className="mr-2 size-4" />Contenus</TabsTrigger></TabsList><TabsContent value="requests"><RequestManager /></TabsContent><TabsContent value="equipment"><EquipmentManager /></TabsContent><TabsContent value="categories"><CategoryManager /></TabsContent><TabsContent value="content"><ContentManager /></TabsContent></Tabs>
  </section>;
}

type EquipmentRow = Database['public']['Tables']['equipment']['Row'];
function EquipmentManager() {
  const client = useQueryClient(); const [editor, setEditor] = useState<{ item: EquipmentRow | null } | null>(null); const [search, setSearch] = useState('');
  const { data, isLoading, error } = useQuery({ queryKey: ['admin-equipment'], queryFn: async () => { const result = await supabase.from('equipment').select('*').order('created_at', { ascending: false }); if (result.error) throw result.error; return result.data; } });
  async function remove(item: EquipmentRow) { if (!window.confirm(`Supprimer définitivement « ${item.name} » ?`)) return; const result = await supabase.from('equipment').delete().eq('id', item.id).select('id').single(); if (result.error) { toast.error('Suppression impossible.'); return; } if (item.images.length) await supabase.storage.from('equipment').remove(item.images); await client.invalidateQueries(); toast.success('Équipement supprimé'); }
  const rows = data?.filter(row => `${row.name} ${row.brand} ${row.model}`.toLowerCase().includes(search.toLowerCase()));
  return <><div className="mb-6 flex flex-wrap justify-between gap-4"><Input aria-label="Rechercher un équipement" className="max-w-md" placeholder="Nom, marque, modèle…" value={search} onChange={e => setSearch(e.target.value)} /><Button onClick={() => setEditor({ item: null })}><Plus />Ajouter un équipement</Button></div>{isLoading ? <p>Chargement…</p> : error ? <p className="text-destructive">Chargement impossible.</p> : !rows?.length ? <p className="py-12 text-muted-foreground">Aucun équipement enregistré pour ces critères.</p> : <div className="divide-y divide-border">{rows.map(item => <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 py-5"><div><p className="text-xs text-muted-foreground">{item.published ? 'Publié' : 'Brouillon'} · {AVAILABILITY_LABEL[item.availability]}</p><h3 className="mt-1 text-xl font-semibold">{item.name}</h3><p className="text-sm text-muted-foreground">{item.brand} {item.model} · {formatPrice(item.price) ?? 'Prix sur demande'}</p></div><div className="flex gap-2"><Button variant="outline" onClick={() => setEditor({ item })}><Pencil />Modifier</Button><Button variant="ghost" size="icon" aria-label={`Supprimer ${item.name}`} onClick={() => remove(item)}><Trash2 /></Button></div></div>)}</div>}{editor && <EquipmentEditor item={editor.item} onClose={() => setEditor(null)} />}</>;
}