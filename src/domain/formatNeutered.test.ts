import { formatNeutered } from './formatNeutered';

describe('formatNeutered', () => {
  it('returns null when there is no neutered', () => {
    const neutered = null;
    const result = formatNeutered(neutered);
    expect(result).toBeNull();
  });
  it('returns "Sim" when the value of neutered is 1.', () => {
    const neutered = 1;
    const result = formatNeutered(neutered);
    expect(result).toBe('Sim');
  });
  it('returns "Não" when the value of neutered is 0.', () => {
    const neutered = 0;
    const result = formatNeutered(neutered);
    expect(result).toBe('Não');
  });
});
