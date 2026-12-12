import { formatDate, formatDisplayDate, formatWeekdayDate } from './date';

describe('formatDisplayDate', () => {
  it('takes a date as a string and returns it in the format “DD/MM/YYYY"', () => {
    const date = '2026-01-05';
    const result = formatDisplayDate(date);
    expect(result).toBe('05/01/2026');
  });
});

describe('formatDate', () => {
  it('takes a date and returns it in the format YYYY-MM-DD', () => {
    const date = new Date(2026, 0, 5);
    const result = formatDate(date);
    expect(result).toBe('2026-01-05');
  });
});

describe('formatWeekdayDate', () => {
  it('takes a date and returns it written out in full', () => {
    const date = new Date(2026, 0, 5);
    const result = formatWeekdayDate(date);
    expect(result).toBe('segunda, 5 de janeiro');
  });
  it('should format date properly on saturday without failing when "-feira" is absent', () => {
    const date = new Date(2026, 0, 10);
    const result = formatWeekdayDate(date);
    expect(result).toBe('sábado, 10 de janeiro');
  });
});
