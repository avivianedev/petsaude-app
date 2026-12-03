import { toNewPet } from './toNewPet';

const validForm = {
  name: 'Viviane',
  species: 'Cão',
  sex: 'Macho',
  otherSpecies: 'Coelho',
  breed: '',
  birthDate: '',
  coat: '',
  microchip: '',
  weight: '',
  neutered: '',
  photoUri: '',
};

describe('toNewPet', () => {
  it('removes leading and trailing spaces from the name', () => {
    const name = '   Viviane   ';
    const result = toNewPet({ ...validForm, name: name });

    expect(result.nome_pet).toBe('Viviane');
  });
  it('keeps the selected species', () => {
    const species = 'Cão';
    const result = toNewPet({ ...validForm, species });

    expect(result.especie).toBe('Cão');
  });
  it('uses the name of the other species when the species is "Outro"', () => {
    const species = 'Outro';
    const otherSpecies = 'Coelho';
    const result = toNewPet({ ...validForm, species, otherSpecies });

    expect(result.especie).toBe('Coelho');
  });
  it('saves empty optional fields as undefined', () => {
    const result = toNewPet(validForm);

    expect(result.data_nascimento).toBeUndefined();
    expect(result.pelagem).toBeUndefined();
    expect(result.raca).toBeUndefined();
    expect(result.microchip).toBeUndefined();
  });

  it('maps each filled field to its database column', () => {
    const coat = 'Dourada';
    const breed = 'Golden Retriever';
    const birthDate = '2025-01-08';
    const microchip = '123456789';

    const result = toNewPet({
      ...validForm,
      coat,
      breed,
      birthDate,
      microchip,
    });

    expect(result.data_nascimento).toBe(birthDate);
    expect(result.pelagem).toBe(coat);
    expect(result.raca).toBe(breed);
    expect(result.microchip).toBe(microchip);
  });
  it('treats fields with only spaces as empty', () => {
    const coat = '  ';
    const breed = '  ';
    const microchip = '     ';

    const result = toNewPet({
      ...validForm,
      coat,
      breed,
      microchip,
    });

    expect(result.pelagem).toBeUndefined();
    expect(result.raca).toBeUndefined();
    expect(result.microchip).toBeUndefined();
  });
  it('keeps letters in the microchip number', () => {
    const microchip = '125478TH';
    const result = toNewPet({ ...validForm, microchip });

    expect(result.microchip).toBe('125478TH');
  });
  it('converts a weight with a decimal comma into a number', () => {
    const weight = '4,5';
    const result = toNewPet({ ...validForm, weight });

    expect(result.peso).toBe(4.5);
  });
  it('accepts a weight with a decimal point', () => {
    const weight = '4.5';
    const result = toNewPet({ ...validForm, weight });

    expect(result.peso).toBe(4.5);
  });
  it('does not turn an empty weight into zero', () => {
    const weight = '';
    const result = toNewPet({ ...validForm, weight });

    expect(result.peso).toBeUndefined();
  });
  it('converts “Sim” to 1', () => {
    const neutered = 'Sim';
    const result = toNewPet({ ...validForm, neutered });

    expect(result.castrado).toBe(1);
  });
  it('converts “Não” to 0', () => {
    const neutered = 'Não';
    const result = toNewPet({ ...validForm, neutered });

    expect(result.castrado).toBe(0);
  });
  it('returns undefined when no option is selected', () => {
    const neutered = '';
    const result = toNewPet({ ...validForm, neutered });

    expect(result.castrado).toBeUndefined();
  });
  it('maps the photo URI to the photo column', () => {
    const photoUri = '/foto/pet';
    const result = toNewPet({ ...validForm, photoUri });

    expect(result.foto).toBe(photoUri);
  });
  it('returns undefined when the photo is empty', () => {
    const photoUri = '';
    const result = toNewPet({ ...validForm, photoUri });

    expect(result.foto).toBeUndefined();
  });
});
