import { StyleSheet, View } from 'react-native';
import { EmptyState } from '../EmptyState';

export const MedicinesTab = () => {
  return (
    <View style={styles.container}>
      <EmptyState message='Nenhum medicamento cadastrado.' />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
