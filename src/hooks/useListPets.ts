import { PetSummary } from '@/domain/pet';
import { getDatabase } from '@/repositories/database';
import { listPets } from '@/repositories/petRepository';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

export const useListPets = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pets, setPets] = useState<PetSummary[]>([]);

  useFocusEffect(
    useCallback(() => {
      getPet();
    }, []),
  );

  async function getPet() {
    setError(null);
    try {
      setIsLoading(true);
      const db = await getDatabase();
      const result = await listPets(db);
      setPets(result);
    } catch {
      setError('Não foi possível carregar os pets.');
    } finally {
      setIsLoading(false);
    }
  }

  return { error, getPet, isLoading, pets };
};
