import { Wrench, ShieldCheck, Activity, Cog, Zap, Package, Headset, GraduationCap } from 'lucide-react';
import { TRAININGS } from '@/lib/site';
import { useSiteContent } from '@/lib/data';

export function MaintenanceContent() {
  const { data } = useSiteContent();
  const services = [
    { icon: ShieldCheck, title: 'Maintenance préventive', text: 'Entretien périodique, contrôles et suivi des points d’usure pour anticiper les pannes.' },
    { icon: Wrench, title: 'Maintenance corrective', text: 'Analyse du dysfonctionnement et remise en état de l’équipement.' },
    { icon: Activity, title: 'Diagnostic technique', text: 'Recherche des causes mécaniques, hydrauliques et électriques.' },
    { icon: Cog, title: 'Réparation des engins', text: 'Interventions adaptées aux équipements de chantier et de manutention.' },
    { icon: Zap, title: 'Groupes électrogènes', text: 'Contrôle de la motorisation et des systèmes de production électrique.' },
    { icon: Package, title: 'Pièces de rechange', text: 'Recherche des références compatibles avec la marque et le modèle de votre matériel.' },
    { icon: Headset, title: 'Assistance technique', text: 'Accompagnement dans l’identification de vos besoins et la préparation de l’intervention.' },
  ];
  return <><p className="mb-8 max-w-3xl whitespace-pre-line text-muted-foreground">{data?.['maintenance_intro'] || 'L’entretien de vos équipements contribue à la sécurité et à la continuité de vos opérations. Décrivez votre besoin pour permettre à notre équipe d’étudier l’intervention.'}</p><div className="mb-14 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">{services.map(s => <div key={s.title} className="border-t border-border pt-5"><s.icon className="mb-4 size-7" /><h2 className="text-2xl font-bold uppercase">{s.title}</h2><p className="mt-3 text-sm text-muted-foreground">{s.text}</p></div>)}</div><h2 className="mb-6 text-3xl font-bold uppercase">Demande d’intervention</h2></>;
}

export function TrainingContent() {
  const { data } = useSiteContent();
  return <><p className="mb-8 max-w-3xl whitespace-pre-line text-muted-foreground">{data?.['training_intro'] || 'Une approche pratique de la conduite, des vérifications avant utilisation et des règles de sécurité. Les disponibilités et les modalités sont précisées après étude de votre inscription.'}</p><div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{TRAININGS.map(t => <div key={t} className="rounded-sm border border-border bg-card p-6"><GraduationCap className="mb-4 size-7" /><h2 className="text-2xl font-bold uppercase">{t}</h2><p className="mt-3 text-sm text-muted-foreground">Prise en main, sécurité, manœuvres et conduite pratique.</p></div>)}</div><h2 className="mb-6 text-3xl font-bold uppercase">Inscription à une formation</h2></>;
}