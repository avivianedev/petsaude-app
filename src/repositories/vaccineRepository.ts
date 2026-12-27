import { NewVaccine } from '@/domain/vaccine';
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
