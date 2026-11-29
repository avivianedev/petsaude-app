import { PetForm, toNewPet } from '@/domain/toNewPet';
import { getDatabase } from '@/repositories/database';
import { createPet } from '@/repositories/petRepository';
import { useState } from 'react';

export const useCreatePet = () => {
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function savePet(petForm: PetForm) {
    setError(null);
    setIsSaving(true);

    try {
      const db = await getDatabase();
      const data = toNewPet(petForm);
      const id = await createPet(db, data);

      return id;
    } catch {
      setError('Não foi possível salvar o pet.');
      return null;
    } finally {
      setIsSaving(false);
    }
  }

  const clearError = () => {
    setError(null);
  };
  return { savePet, error, isSaving, clearError };
};
