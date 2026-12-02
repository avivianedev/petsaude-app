import type { NewPet } from '@/repositories/petRepository';
import { parseDecimal } from './number';

export type PetForm = {
  name: string;
  species: string;
  sex: string;
  microchip: string;
  breed: string;
  birthDate: string;
  weight: string;
  otherSpecies: string;
  neutered: string;
  coat: string;
  photoUri: string;
};

export const getNeutered = (neutered: string) => {
  if (neutered === 'Sim') return 1;
  if (neutered === 'Não') return 0;
  return undefined;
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
    castrado: getNeutered(form.neutered),
    foto: form.photoUri || undefined,
  };

  return newPet;
};
