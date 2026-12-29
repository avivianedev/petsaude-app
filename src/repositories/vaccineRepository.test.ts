import {
  createTestDatabase,
  TestDatabase,
} from '@/test-utils/createTestDatabase';
import { createPet } from './petRepository';
import { createTables } from './schema';
import { createVaccine, listVaccinesByPetId } from './vaccineRepository';

const newPet = {
  nome_pet: 'Thor',
  especie: 'Cão',
  sexo: 'Macho',
  raca: 'Labrador',
  peso: 4.5,
  castrado: 1,
};
describe('vaccineRepository', () => {
  let db: TestDatabase;
  beforeEach(async () => {
    db = await createTestDatabase();
    await createTables(db);
  });
  afterEach(async () => {
    await db.closeAsync();
  });

  describe('createVaccine', () => {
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

  describe('listVaccinesByPetId', () => {
    it('returns the pet vaccines from the most recent application to the oldest', async () => {
      const petId = await createPet(db, newPet);

      const newVaccine_1 = {
        petId,
        name: 'V10',
        applicationDate: '2026-03-10',
        nextDose: null,
      };

      const newVaccine_2 = {
        petId,
        name: 'antirrábica',
        applicationDate: '2026-10-20',
        nextDose: null,
      };
      const id_1 = await createVaccine(db, newVaccine_1);
      const id_2 = await createVaccine(db, newVaccine_2);

      const vaccines = await listVaccinesByPetId(db, petId);

      expect(vaccines).toEqual([
        {
          id: id_2,
          name: 'antirrábica',
          applicationDate: '2026-10-20',
          nextDose: null,
        },
        {
          id: id_1,
          name: 'V10',
          applicationDate: '2026-03-10',
          nextDose: null,
        },
      ]);
    });

    it('returns an empty list when the pet has no vaccines', async () => {
      const petId = await createPet(db, newPet);
      const vaccines = await listVaccinesByPetId(db, petId);

      expect(vaccines).toEqual([]);
    });

    it('does not return vaccines from another pet', async () => {
      const petId_1 = await createPet(db, newPet);
      const petId_2 = await createPet(db, newPet);

      const v10Vaccine = {
        petId: petId_1,
        name: 'V10',
        applicationDate: '2026-03-10',
        nextDose: null,
      };

      const rabiesVaccine = {
        petId: petId_2,
        name: 'antirrábica',
        applicationDate: '2026-10-20',
        nextDose: null,
      };

      await createVaccine(db, v10Vaccine);
      await createVaccine(db, rabiesVaccine);

      const vaccines = await listVaccinesByPetId(db, petId_2);
      expect(vaccines).toHaveLength(1);
      expect(vaccines[0]).toMatchObject({ name: 'antirrábica' });
    });
  });
});
