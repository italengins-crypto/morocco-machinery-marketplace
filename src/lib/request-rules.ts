export function validateRental(details: Record<string, string>): string | null {
  const start = details['start'];
  const end = details['end'];
  if (!start || !end) return 'Précisez les dates de location.';
  if (end < start) return 'La date de fin doit être postérieure ou égale à la date de début.';
  return null;
}

export function rentalDuration(start: string, end: string): string {
  const days = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1;
  return Number.isFinite(days) && days > 0 ? `${days} jour(s)` : '';
}