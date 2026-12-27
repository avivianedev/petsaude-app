import {
  createTestDatabase,
  TestDatabase,
} from '@/test-utils/createTestDatabase';
import { createPet } from './petRepository';
import { createTables } from './schema';
import { createVaccine } from './vaccineRepository';

const newPet = {
  nome_pet: 'Thor',
  especie: 'Cão',
  sexo: 'Macho',
  raca: 'Labrador',
  peso: 4.5,
  castrado: 1,
};

describe('createVaccine', () => {
  let db: TestDatabase;
  beforeEach(async () => {
    db = await createTestDatabase();
    await createTables(db);
  });
  afterEach(async () => {
    await db.closeAsync();
  });

  it('saves the vaccine and its first application', async () => {
    const petId = await createPet(db, newPet);
    const newVaccine = {
      petId,
      name: 'antirrábica',
      applicationDate: '2026-10-20',
      nextDose: '2026-11-20',
    };
    const vaccineId = await createVaccine(db, newVaccine);
    const row = await db.getFirstAsync(
      'SELECT * FROM aplicacao WHERE id_vacina = ?',
      [vaccineId],
    );
    expect(row).toMatchObject({
      data_aplicacao: '2026-10-20',
      hora_aplicacao: null,
      id_vacina: vaccineId,
      proxima_dose: '2026-11-20',
    });

    const savedVaccine = await db.getFirstAsync(
      'SELECT * FROM vacina WHERE id_vacina = ?',
      [vaccineId],
    );
    expect(savedVaccine).toMatchObject({
      id_pet: petId,
      nome_vacina: 'antirrábica',
    });
  });

  it('stores null when there is no next dose', async () => {
    const petId = await createPet(db, newPet);
    const newVaccine = {
      petId,
      name: 'antirrábica',
      applicationDate: '2026-10-20',
      nextDose: null,
    };

    const vaccineId = await createVaccine(db, newVaccine);
    const row = await db.getFirstAsync(
      'SELECT * FROM aplicacao WHERE id_vacina = ?',
      [vaccineId],
    );

    expect(row).toMatchObject({ proxima_dose: null });
  });

  it('does not keep the vaccine when the application fails', async () => {
    const petId = await createPet(db, newPet);
    const newVaccine = {
      petId,
      name: 'antirrábica',
      applicationDate: '2026-10-20',
      nextDose: null,
    };

    await db.execAsync('DROP TABLE aplicacao');
    await expect(createVaccine(db, newVaccine)).rejects.toThrow();
    const row = await db.getFirstAsync(
      'SELECT * FROM vacina WHERE id_pet = ?',
      [petId],
    );

    expect(row).toBeNull();
  });
});
