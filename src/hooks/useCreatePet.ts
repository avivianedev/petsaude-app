import { PetForm, toNewPet } from '@/domain/toNewPet';
import { getDatabase } from '@/repositories/database';
import { createPet } from '@/repositories/petRepository';

export const useCreatePet = () => {
  async function savePet(petForm: PetForm) {
    const db = await getDatabase();
    const data = toNewPet(petForm);
    const id = await createPet(db, data);

    return id;
  }
  return { savePet };
};
