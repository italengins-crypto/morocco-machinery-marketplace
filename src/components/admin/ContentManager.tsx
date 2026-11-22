import { useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Save } from 'lucide-react';
import { useSiteContent } from '@/lib/data';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const fields = [{ key: 'phone', label: 'Téléphone professionnel' }, { key: 'whatsapp', label: 'WhatsApp (avec indicatif pays)' }, { key: 'email', label: 'Email professionnel' }, { key: 'address', label: 'Adresse' }, { key: 'hours', label: 'Horaires' }, { key: 'home_intro', label: 'Introduction de l’accueil', long: true }, { key: 'about', label: 'Présentation ITALENGINS', long: true }, { key: 'maintenance_intro', label: 'Présentation maintenance', long: true }, { key: 'training_intro', label: 'Présentation formation', long: true }];
export function ContentManager() {
  const { data, isLoading, error } = useSiteContent(); const client = useQueryClient(); const [busy, setBusy] = useState(false);
  async function save(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const form = new FormData(e.currentTarget); setBusy(true); const rows = fields.map(f => ({ key: f.key, value: String(form.get(f.key) ?? '').trim(), updated_at: new Date().toISOString() })); const result = await supabase.from('site_content').upsert(rows, { onConflict: 'key' }); setBusy(false); if (result.error) toast.error('Enregistrement impossible.'); else { await client.invalidateQueries({ queryKey: ['site-content'] }); toast.success('Contenus enregistrés'); } }
  if (isLoading) return <p>Chargement…</p>; if (error) return <p className="text-destructive">Chargement impossible.</p>;
  return <form onSubmit={save} className="grid max-w-4xl gap-5 sm:grid-cols-2">{fields.map(f => <div key={f.key} className={f.long ? 'sm:col-span-2' : ''}><Label htmlFor={`content-${f.key}`}>{f.label}</Label>{f.long ? <Textarea id={`content-${f.key}`} name={f.key} defaultValue={data?.[f.key] ?? ''} rows={4} className="mt-2" /> : <Input id={`content-${f.key}`} name={f.key} type={f.key === 'email' ? 'email' : 'text'} defaultValue={data?.[f.key] ?? ''} className="mt-2" />}</div>)}<div className="sm:col-span-2"><Button type="submit" disabled={busy}><Save />{busy ? 'Enregistrement…' : 'Enregistrer les contenus'}</Button></div></form>;
}