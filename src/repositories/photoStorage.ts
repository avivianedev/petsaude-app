import { Directory, File, Paths } from 'expo-file-system';
const PHOTOS_FOLDER = 'pet';

export const savePetPhoto = async (uri: string) => {
  const petFolder = new Directory(Paths.document, PHOTOS_FOLDER);
  petFolder.create({ idempotent: true });

  const uniqueId = Date.now().toString();
  const source = new File(uri);
  const fileName = `${uniqueId}${source.extension}`;
  const destination = new File(petFolder, fileName);

  await source.copy(destination);

  return fileName;
};

export const getPhotoUri = (fileName: string | null) => {
  const petFolder = new Directory(Paths.document, PHOTOS_FOLDER);
  if (!fileName) {
    return '';
  }
  const destination = new File(petFolder, fileName);
  return destination.uri;
};
