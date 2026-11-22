import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { useSiteContent, whatsappLink } from '@/lib/data';
import { Button } from '@/components/ui/button';

export function ContactDetails() {
  const { data: c } = useSiteContent();
  const wa = whatsappLink(c?.['whatsapp']);
  return <div className="mb-10 grid gap-6 border-b border-border pb-10 sm:grid-cols-2 lg:grid-cols-4">{[
    { icon: Phone, label: 'Téléphone', value: c?.['phone'], href: c?.['phone'] ? `tel:${c['phone'].replace(/[^+\d]/g, '')}` : null },
    { icon: Mail, label: 'Email', value: c?.['email'], href: c?.['email'] ? `mailto:${c['email']}` : null },
    { icon: MapPin, label: 'Adresse au Maroc', value: c?.['address'], href: null },
    { icon: Clock, label: 'Horaires', value: c?.['hours'], href: null },
  ].map(item => <div key={item.label}><item.icon className="mb-3 size-6" /><h2 className="text-lg font-semibold uppercase">{item.label}</h2>{item.href ? <a className="mt-2 block break-words text-sm text-muted-foreground hover:underline" href={item.href}>{item.value}</a> : <p className="mt-2 text-sm text-muted-foreground">{item.value || 'À compléter'}</p>}</div>)}{wa && <Button asChild variant="outline"><a href={wa} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a></Button>}</div>;
}