import * as ImagePicker from 'expo-image-picker';

export const usePetPhoto = () => {
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
      aspect: [1, 1],
    });

    if (result.canceled) return null;

    return result.assets[0].uri;
  };

  return { pickImage };
};
