import { Pet } from '@/domain/pet';
import { getDatabase } from '@/repositories/database';
import { getPetById } from '@/repositories/petRepository';
import { getPhotoUri } from '@/repositories/photoStorage';
import { useEffect, useState } from 'react';

export const useGetPet = (id: number) => {
  const [error, setError] = useState<string | null>(null);
  const [pet, setPet] = useState<Pet | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const photoUri = getPhotoUri(pet?.foto ?? null);

  useEffect(() => {
    async function loadPet() {
      setError(null);
      try {
        setIsLoading(true);
        const db = await getDatabase();
        const result = await getPetById(db, id);
        setPet(result);
      } catch {
        setError('Não foi possível carregar o pet.');
      } finally {
        setIsLoading(false);
      }
    }
    loadPet();
  }, [id]);

  return { pet, isLoading, error, photoUri };
};
