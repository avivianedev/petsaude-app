import { StyleSheet, Text, View } from 'react-native';

export default function Wallet() {
  return (
    <View style={styles.container}>
      <Text>Carteira</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
