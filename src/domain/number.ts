export const parseDecimal = (text: string) => {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return undefined;
  }
  return Number(trimmed.replace(',', '.'));
};
