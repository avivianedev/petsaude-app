import { formatAge } from './formatAge';

describe('formatAge', () => {
  it('returns null when there is no birth date', () => {
    const today = '2026-12-04';
    const date = '';
    const result = formatAge(date, today);

    expect(result).toBe(null);
  });
  it('returns the age in years when the birthday has already passed', () => {
    const today = '2026-12-04';
    const date = '2023-03-10';
    const result = formatAge(date, today);

    expect(result).toBe('3 anos');
  });
  it('returns one year less when the birthday month has come but the day has not.', () => {
    const today = '2026-12-04';
    const date = '2023-12-20';
    const result = formatAge(date, today);

    expect(result).toBe('2 anos');
  });
  it('uses the singular "ano" when the pet is 1 year old.', () => {
    const today = '2026-12-04';
    const date = '2025-12-04';
    const result = formatAge(date, today);

    expect(result).toBe('1 ano');
  });
  it('returns the age in months when the pet is under one year old', () => {
    const today = '2026-12-04';
    const date = '2026-04-04';
    const result = formatAge(date, today);

    expect(result).toBe('8 meses');
  });
  it('uses the singular "mês" when the pet is 1 month old', () => {
    const today = '2026-12-04';
    const date = '2026-11-04';
    const result = formatAge(date, today);

    expect(result).toBe('1 mês');
  });
  it('returns "Recém-nascido" when the pet is under one month old', () => {
    const today = '2026-12-04';
    const date = '2026-12-01';
    const result = formatAge(date, today);

    expect(result).toBe('Recém-nascido');
  });
  it('returns one year less when the birthday month has not arrived yet', () => {
    const today = '2026-11-04';
    const date = '2023-12-20';
    const result = formatAge(date, today);

    expect(result).toBe('2 anos');
  });
  it('returns "Recém-nascido" when the year has changed but less than a month has passed', () => {
    const today = '2026-01-05';
    const date = '2025-12-20';
    const result = formatAge(date, today);

    expect(result).toBe('Recém-nascido');
  });
  it('returns "Recém-nascido" when the month has changed but less than a month has passed', () => {
    const today = '2026-12-04';
    const date = '2026-11-10';
    const result = formatAge(date, today);

    expect(result).toBe('Recém-nascido');
  });
});
