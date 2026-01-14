import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, Image, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function InventoryScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaProvider>
      <Text>THIS IS THE INVENTORY</Text>
      <SafeAreaView style={styles.container}>
        <Text>Hey</Text>
        <CustomButton
          title={require('../assets/buttons/add_task_button.png')}
          onPress={() => navigation.navigate('Main')}
          customeStyle={styles.addTaskButton}
        />

        <StatusBar style='auto' />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const CustomButton = ({ onPress, title, customeStyle }) => (
  <TouchableOpacity onPress={onPress} style={styles.buttonContainer}>
    <Image source={title} style={customeStyle} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c8d238ff',
    alignItems: 'center',
  },

  addTaskButton: {
    width: 67,
    height: 67,
    marginTop: '193%',
    marginLeft: '78%',
  },

  buttonContainer: {
    justifyContent: 'flex-end',
    position: 'absolute',
  },
});
