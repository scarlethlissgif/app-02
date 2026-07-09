import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import ImcScreen from './screens/ImcScreen';
import FormularioScreen from './screens/FormularioScreen';

export default function App() {
  return (
    <View style={styles.container}>
    {/*<ImcScreen/>*/}
    <FormularioScreen/>
    </View>
  );
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: '#c9aff8',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
