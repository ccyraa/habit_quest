import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.headerText}>Habit Quest</Text>

        {/* ONLY SHOW THIS IF AN AVATAR HAS NOT YET BEEN CREATED */}
        <CustomButton title='Create Avatar' onPress={() => navigation.navigate('CreateAvatar')} />
        <CustomButton title='Settings' onPress={() => {navigation.navigate('Settings')}} />

        <StatusBar style='auto' />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B2021',
    alignItems: 'center',
  },

  headerText: {
    color: 'white',
    fontSize: 40,
    marginTop: '25%',
    // TODO: Change font to DejaVu Sans or smthn
    fontFamily: 'DejaVu Sans',
    paddingBottom: '20%',
  },

  button: {
    color: '#1B2021',
    fontSize: 25,
  },

  buttonContainer: {
    backgroundColor: '#668F80',
    width: 260,
    height: 85,
    borderRadius: '8%',
    marginTop: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const CustomButton = ({ onPress, title, style, textStyle }) => (
  <TouchableOpacity onPress={onPress} style={[styles.buttonContainer, style]}>
    <Text style={[styles.button, textStyle]}>{title}</Text>
  </TouchableOpacity>
);
