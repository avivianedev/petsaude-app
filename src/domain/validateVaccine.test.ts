import { VaccineFormData, validateVaccine } from './validateVaccine';

const newVaccine: VaccineFormData = {
  name: 'Vacina A',
  applicationDate: '2026-10-20',
  nextDose: '2027-10-20',
};
const today = '2026-12-29';

describe('validateVaccine', () => {
  it('returns no errors when the data is valid', () => {
    const result = validateVaccine(newVaccine, today);
    expect(result).toEqual({});
  });

  it('returns no errors when there is no next dose', () => {
    const result = validateVaccine({ ...newVaccine, nextDose: '' }, today);
    expect(result).toEqual({});
  });

  it('requires a name', () => {
    const result = validateVaccine({ ...newVaccine, name: '  ' }, today);
    expect(result.name).toEqual('O nome não pode ser em branco');
  });

  it('requires an application date', () => {
    const result = validateVaccine(
      { ...newVaccine, applicationDate: '' },
      today,
    );
    expect(result.applicationDate).toEqual('Informe a data de aplicação');
  });
  it('rejects an application date in the future', () => {
    const result = validateVaccine(
      { ...newVaccine, applicationDate: '2026-12-30' },
      today,
    );
    expect(result.applicationDate).toEqual('A data não pode ser futura');
  });
  it('rejects a next dose before the application date', () => {
    const result = validateVaccine(
      { ...newVaccine, applicationDate: '2026-10-20', nextDose: '2026-10-19' },
      today,
    );
    expect(result.nextDose).toEqual('A data não pode ser anterior à aplicação');
  });
  it('accepts a next dose on the application date', () => {
    const result = validateVaccine(
      { ...newVaccine, applicationDate: '2026-10-20', nextDose: '2026-10-20' },
      today,
    );
    expect(result).toEqual({});
  });
});
