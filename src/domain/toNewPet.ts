import type { NewPet } from '@/repositories/petRepository';

type PetForm = {
  name: string;
  species: string;
  sex: string;
  microchip: string;
  breed: string;
  birthDate: string;
  weight: string;
  otherSpecies: string;
  //   neutered: string;
  coat: string;
};

const parseDecimal = (text: string) => {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return undefined;
  }
  return Number(trimmed.replace(',', '.'));
};

export const toNewPet = (form: PetForm): NewPet => {
  const species =
    form.species === 'Outro' ? form.otherSpecies.trim() : form.species;

  const newPet: NewPet = {
    nome_pet: form.name.trim(),
    especie: species,
    sexo: form.sex,
    pelagem: form.coat.trim() || undefined,
    raca: form.breed.trim() || undefined,
    data_nascimento: form.birthDate || undefined,
    microchip: form.microchip.trim() || undefined,
    peso: parseDecimal(form.weight),
  };

  return newPet;
};
