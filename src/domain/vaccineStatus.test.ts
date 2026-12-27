import { getVaccineStatus } from './vaccineStatus';
const today = '2026-01-10';

describe('getVaccineStatus', () => {
  it('returns "upToDate" when there is no next dose', () => {
    const nextDose = null;
    const result = getVaccineStatus(nextDose, today);
    expect(result).toBe('upToDate');
  });

  it('returns "overdue" when the next dose was yesterday', () => {
    const nextDose = '2026-01-09';
    const result = getVaccineStatus(nextDose, today);
    expect(result).toBe('overdue');
  });

  it('returns "dueSoon" when the next dose is today', () => {
    const nextDose = '2026-01-10';
    const result = getVaccineStatus(nextDose, today);
    expect(result).toBe('dueSoon');
  });

  it('returns "dueSoon" when the next dose is 30 days away', () => {
    const nextDose = '2026-02-09';
    const result = getVaccineStatus(nextDose, today);
    expect(result).toBe('dueSoon');
  });

  it('returns "upToDate" when the next dose is 31 days away', () => {
    const nextDose = '2026-02-10';
    const result = getVaccineStatus(nextDose, today);
    expect(result).toBe('upToDate');
  });
});
