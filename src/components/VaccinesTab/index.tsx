import { StyleSheet, View } from 'react-native';
import { EmptyState } from '../EmptyState';

export const VaccinesTab = () => {
  return (
    <View style={styles.container}>
      <EmptyState message='Nenhuma vacina cadastrada.' />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
