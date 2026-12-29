export type VaccineFormData = {
  name: string;
  applicationDate: string;
  nextDose?: string;
};

type VaccineFormErrors = {
  name?: string;
  applicationDate?: string;
  nextDose?: string;
};

const isFilled = (value: string) => {
  const trimmed = value.trim();
  return trimmed.length > 0;
};

export const validateVaccine = (
  form: VaccineFormData,
  today: string,
): VaccineFormErrors => {
  const errors: VaccineFormErrors = {};

  if (!isFilled(form.name)) errors.name = 'O nome não pode ser em branco';
  if (!isFilled(form.applicationDate))
    errors.applicationDate = 'Informe a data de aplicação';

  if (form.applicationDate > today)
    errors.applicationDate = 'A data não pode ser futura';

  if (form.nextDose) {
    if (form.nextDose < form.applicationDate)
      errors.nextDose = 'A data não pode ser anterior à aplicação';
  }

  return errors;
};
