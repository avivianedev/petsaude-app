import {
  createTestDatabase,
  type TestDatabase,
} from '@/test-utils/createTestDatabase';

import { createPet, getPetById, listPets } from './petRepository';
import { createTables } from './schema';

describe('petRepository', () => {
  let db: TestDatabase;

  beforeEach(async () => {
    db = await createTestDatabase();
    await createTables(db);
  });
  afterEach(async () => {
    await db.closeAsync();
  });

  it('saves a pet and returns the same data when fetched by id', async () => {
    const newPet = {
      nome_pet: 'Thor',
      especie: 'Cão',
      sexo: 'Macho',
      raca: 'Labrador',
      peso: 4.5,
      castrado: 1,
    };

    const id = await createPet(db, newPet);
    const pet = await getPetById(db, id);

    expect(pet).toEqual({
      id_pet: id,
      nome_pet: 'Thor',
      especie: 'Cão',
      sexo: 'Macho',
      id_tutor: null,
      pelagem: null,
      data_nascimento: null,
      raca: 'Labrador',
      peso: 4.5,
      foto: null,
      microchip: null,
      castrado: 1,
    });
  });

  it('returns null when the pet does not exist', async () => {
    const pet = await getPetById(db, 999);

    expect(pet).toBeNull();
  });
  it('stores null in the optional fields that were not provided', async () => {
    const id = await createPet(db, {
      nome_pet: 'Mia',
      especie: 'Gato',
      sexo: 'Fêmea',
    });

    const pet = await getPetById(db, id);

    expect(pet?.raca).toBeNull();
    expect(pet?.peso).toBeNull();
    expect(pet?.castrado).toBeNull();
  });
  it('rejects a pet linked to a tutor that does not exist', async () => {
    await expect(
      createPet(db, {
        nome_pet: 'Rex',
        especie: 'Cão',
        sexo: 'Macho',
        id_tutor: 999,
      }),
    ).rejects.toThrow(/FOREIGN KEY/);
  });
  it('treats malicious text as plain data, not as SQL', async () => {
    const maliciousName = "Rex'); DROP TABLE pet;--";

    const id = await createPet(db, {
      nome_pet: maliciousName,
      especie: 'Cão',
      sexo: 'Macho',
    });
    const pet = await getPetById(db, id);
    expect(pet?.nome_pet).toBe(maliciousName);
  });
  it('returns an empty list when the table is empty', async () => {
    const pets = await listPets(db);
    expect(pets).toEqual([]);
  });

  it('returns all pets in the order they were registered', async () => {
    const id_01 = await createPet(db, {
      nome_pet: 'Mia',
      especie: 'Gato',
      sexo: 'Fêmea',
      raca: 'Bengal',
    });
    const id_02 = await createPet(db, {
      nome_pet: 'Thor',
      especie: 'Cão',
      sexo: 'Macho',
      raca: 'Golden Retriever',
    });
    const pets = await listPets(db);
    expect(pets).toEqual([
      {
        id_pet: id_01,
        nome_pet: 'Mia',
        data_nascimento: null,
        raca: 'Bengal',
        foto: null,
      },
      {
        id_pet: id_02,
        nome_pet: 'Thor',
        raca: 'Golden Retriever',
        data_nascimento: null,
        foto: null,
      },
    ]);
  });
  it('returns null for the breed, birth date and photo when they were not provided', async () => {
    const id = await createPet(db, {
      nome_pet: 'Hanna',
      especie: 'Cão',
      sexo: 'Fêmea',
    });
    const pets = await listPets(db);
    expect(pets).toEqual([
      {
        id_pet: id,
        nome_pet: 'Hanna',
        raca: null,
        data_nascimento: null,
        foto: null,
      },
    ]);
  });
});
