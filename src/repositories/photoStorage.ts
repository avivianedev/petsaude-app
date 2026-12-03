import { Directory, File, Paths } from 'expo-file-system';

export const savePetPhoto = async (uri: string) => {
  const petFolder = new Directory(Paths.document, 'pet');
  petFolder.create({ idempotent: true });

  const uniqueId = Date.now().toString();
  const source = new File(uri);
  const fileName = `${uniqueId}${source.extension}`;
  const destination = new File(petFolder, fileName);

  await source.copy(destination);

  return fileName;
};
