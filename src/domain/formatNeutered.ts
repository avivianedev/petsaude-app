export const formatNeutered = (value: number | null) => {
  if (value === 1) return 'Sim';
  if (value === 0) return 'Não';
  return null;
};
