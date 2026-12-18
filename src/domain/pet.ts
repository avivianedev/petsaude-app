export interface NewPet {
  nome_pet: string;
  especie: string;
  sexo: string;
  id_tutor?: number;
  pelagem?: string;
  data_nascimento?: string;
  raca?: string;
  peso?: number;
  foto?: string;
  microchip?: string;
  castrado?: number;
}

export interface Pet {
  id_pet: number;
  nome_pet: string;
  especie: string;
  sexo: string;
  id_tutor: number | null;
  pelagem: string | null;
  data_nascimento: string | null;
  raca: string | null;
  peso: number | null;
  foto: string | null;
  microchip: string | null;
  castrado: number | null;
}

export type PetSummary = Pick<
  Pet,
  'id_pet' | 'nome_pet' | 'raca' | 'data_nascimento' | 'foto'
>;
