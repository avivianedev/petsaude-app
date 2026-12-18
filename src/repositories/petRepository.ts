import { NewPet, Pet, PetSummary } from '@/domain/pet';
import type { Database } from './types';

export const createPet = async (db: Database, pet: NewPet): Promise<number> => {
  const result = await db.runAsync(
    `
           INSERT INTO pet
           (nome_pet, especie, sexo, id_tutor, pelagem,data_nascimento, raca, 
           peso, foto,microchip, castrado) 
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
    [
      pet.nome_pet,
      pet.especie,
      pet.sexo,
      pet.id_tutor ?? null,
      pet.pelagem ?? null,
      pet.data_nascimento ?? null,
      pet.raca ?? null,
      pet.peso ?? null,
      pet.foto ?? null,
      pet.microchip ?? null,
      pet.castrado ?? null,
    ],
  );
  return result.lastInsertRowId;
};

export const getPetById = async (
  db: Database,
  id: number,
): Promise<Pet | null> => {
  const pet = await db.getFirstAsync<Pet>(
    'SELECT * FROM pet WHERE id_pet = ?',
    [id],
  );

  return pet;
};

export const listPets = async (db: Database): Promise<PetSummary[]> => {
  const pets = await db.getAllAsync<PetSummary>(
    'SELECT id_pet,nome_pet,raca,data_nascimento,foto from pet ORDER BY id_pet',
    [],
  );
  return pets;
};
