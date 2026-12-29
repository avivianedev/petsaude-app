import { NewVaccine, VaccineSummary } from '@/domain/vaccine';
import { Database } from './types';

export const createVaccine = async (
  db: Database,
  vaccine: NewVaccine,
): Promise<number> => {
  await db.execAsync('BEGIN');

  try {
    const result = await db.runAsync(
      `INSERT INTO vacina
        (nome_vacina, id_pet)
        VALUES(?,?)
        `,
      [vaccine.name, vaccine.petId],
    );

    const vaccineId = result.lastInsertRowId;
    await db.runAsync(
      `INSERT INTO aplicacao
        (data_aplicacao, proxima_dose, id_vacina) 
        VALUES(?,?,?)
        `,
      [vaccine.applicationDate, vaccine.nextDose ?? null, vaccineId],
    );

    await db.execAsync('COMMIT');
    return vaccineId;
  } catch (error) {
    await db.execAsync('ROLLBACK');
    throw error;
  }
};

export const listVaccinesByPetId = async (
  db: Database,
  petId: number,
): Promise<VaccineSummary[]> => {
  const vaccines = await db.getAllAsync<VaccineSummary>(
    `
    SELECT v.id_vacina AS id, v.nome_vacina AS name, a.data_aplicacao AS applicationDate, a.proxima_dose AS nextDose
    FROM vacina as v
    LEFT JOIN aplicacao a ON a.id_vacina = v.id_vacina
    WHERE v.id_pet = ?
    ORDER BY applicationDate DESC
    
    `,
    [petId],
  );

  return vaccines;
};
