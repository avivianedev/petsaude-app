export type VaccineStatus = 'upToDate' | 'dueSoon' | 'overdue';

export const getVaccineStatus = (
  nextDose: string | null,
  today: string,
): VaccineStatus => {
  if (!nextDose) return 'upToDate';
  const [year, month, day] = nextDose.split('-').map(Number);
  const [currentYear, currentMonth, currentDay] = today.split('-').map(Number);

  const utcNext = Date.UTC(year, month - 1, day);
  const utcToday = Date.UTC(currentYear, currentMonth - 1, currentDay);

  const msPerDay = 1000 * 60 * 60 * 24;

  const diffDays = Math.floor((utcNext - utcToday) / msPerDay);

  if (diffDays < 0) return 'overdue';
  if (diffDays <= 30) return 'dueSoon';
  return 'upToDate';
};
