export type NewVaccine = {
  petId: number;
  name: string;
  applicationDate: string;
  nextDose?: string | null;
};

export type VaccineSummary = {
  id: number;
  name: string;
  applicationDate: string | null;
  nextDose: string | null;
};
