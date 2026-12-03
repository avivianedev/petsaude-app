import { getPetInitial } from './petInitial';

describe('getPetInitial', () => {
  it('returns the first letter of the name', () => {
    const text = 'Rex';
    const result = getPetInitial(text);
    expect(result).toBe('R');
  });
  it('returns an uppercase letter when the name is lowercase', () => {
    const text = 'rex';
    const result = getPetInitial(text);
    expect(result).toBe('R');
  });
  it('removes leading and trailing spaces from the name', () => {
    const text = '  r  ex   ';
    const result = getPetInitial(text);
    expect(result).toBe('R');
  });
  it('returns an empty string when the name has only spaces', () => {
    const text = '      ';
    const result = getPetInitial(text);
    expect(result).toBe('');
  });
  it('returns an empty string when the name is empty', () => {
    const text = '';
    const result = getPetInitial(text);
    expect(result).toBe('');
  });
});
