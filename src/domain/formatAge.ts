export const formatAge = (birthDate: string | null, today: string) => {
  if (!birthDate) return null;
  const [year, month, day] = birthDate.split('-').map(Number);
  const [currentYear, currentMonth, currentDay] = today.split('-').map(Number);

  let meses = (currentYear - year) * 12 + (currentMonth - month);
  if (currentDay < day) meses -= 1;

  let yearTextComplement = Math.floor(meses / 12) === 1 ? 'ano' : 'anos';
  const monthTextComplement = meses === 1 ? 'mês' : 'meses';

  if (meses === 0) return 'Recém-nascido';
  if (meses < 12) return `${Math.floor(meses)} ${monthTextComplement}`;

  return `${Math.floor(meses / 12)} ${yearTextComplement}`;
};
