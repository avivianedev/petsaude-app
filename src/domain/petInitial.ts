export const getPetInitial = (text: string) => {
  const trimmedString = text.trim();
  const firstLetter = trimmedString.charAt(0);
  return firstLetter.toUpperCase();
};
