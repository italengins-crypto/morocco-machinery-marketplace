import { describe, expect, it } from 'vitest';
import { validateRental, rentalDuration } from '@/lib/request-rules';
import { baseSchema } from '@/lib/requests';

describe('Request validation', () => {
  it('rejects a rental ending before its start', () => {
    expect(validateRental({ start: '2026-12-10', end: '2026-12-09' })).not.toBeNull();
    expect(validateRental({ start: '2026-12-10', end: '2026-12-12' })).toBeNull();
  });
  it('records an inclusive rental duration', () => {
    expect(rentalDuration('2026-12-10', '2026-12-12')).toBe('3 jour(s)');
  });
  it('requires the client name and phone', () => {
    expect(baseSchema.safeParse({ full_name: '', phone: '', email: '', company: '', message: '' }).success).toBe(false);
    expect(baseSchema.safeParse({ full_name: 'Client Test', phone: '+212600000000', email: '', company: '', message: '' }).success).toBe(true);
  });
});