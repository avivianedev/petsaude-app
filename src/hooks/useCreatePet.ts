import { PetForm, toNewPet } from '@/domain/toNewPet';
import { getDatabase } from '@/repositories/database';
import { createPet } from '@/repositories/petRepository';
import { savePetPhoto } from '@/repositories/photoStorage';
import { useState } from 'react';

export const useCreatePet = () => {
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function savePet(petForm: PetForm) {
    setError(null);
    setIsSaving(true);
    let photoToSave = petForm.photoUri;

    try {
      const db = await getDatabase();
      if (photoToSave) {
        photoToSave = await savePetPhoto(photoToSave);
      }

      const data = toNewPet({ ...petForm, photoUri: photoToSave });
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
