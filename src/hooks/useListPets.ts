import { getDatabase } from '@/repositories/database';
import { listPets, PetSummary } from '@/repositories/petRepository';
import { useEffect, useState } from 'react';

export const useListPets = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pets, setPets] = useState<PetSummary[]>([]);

  useEffect(() => {
    getPet();
  }, []);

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
