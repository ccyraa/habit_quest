import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import Dropdown from 'react-native-input-select';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CreateAvatarScreen() {
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({});

  // do smthn with main
  const onSubmit = async (data) => {
    const user = {
      name: data.characterName,
      class: data.class,
      avatar: 'blue wizard',
      level: 1,
      xp: 0,
      max_xp: 50,
      health: 100,
      max_health: 100,
      money: 0,
      tasks: [{}],
      inventory_items: {},
    };
    await saveUserData(user);

    navigation.navigate('Main');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.headerText}>Create Your Avatar</Text>

        <Controller
          control={control}
          rules={{
            required: true,
            maxLength: 50,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.userInputContainer}>
              <TextInput
                style={styles.nameInput}
                placeholder='Name'
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholderTextColor='white'
              />
            </View>
          )}
          name='characterName'
        />
        {errors.characterName && (
          <Text style={{ color: 'red' }}>
            Name must be between 1 and 50 characters
          </Text>
        )}

        <Controller
          control={control}
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.dropdownContainer}>
              <Dropdown
                placeholder='Select a character class...'
                options={[
                  { label: 'Wizard', value: 'Wizard' },
                  { label: 'Druid', value: 'Druid' },
                  { label: 'Rogue', value: 'Rogue' },
                ]}
                selectedValue={value}
                onValueChange={onChange}
                onBlur={onBlur}
                style={styles.characterClass}
                primaryColor='#406C96'
                dropdownStyle={styles.characterClass}
                selectedItemStyle={styles.selectedItem}
                placeholderStyle={styles.placeholder}
              />
            </View>
          )}
          name='class'
        />
        {errors.class && <Text style={{ color: 'red' }}>Required</Text>}

        <CustomButton title='Create' onPress={handleSubmit(onSubmit)} />

        <StatusBar style='auto' />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282e30',
    alignItems: 'center',
  },

  dropdownContainer: {
    justifyContent: 'center',
    marginTop: '8%',
  },

  characterClass: {
    backgroundColor: '#406C96',
    borderRadius: '8%',
    width: 290,
    height: 80,
    borderRadius: '8%',
    borderWidth: 0,
  },

  selectedItem: {
    color: 'white',
    fontSize: 20,
  },

  placeholder: {
    color: '#ffffffff',
    fontSize: 20,
  },

  userInputContainer: {
    backgroundColor: '#406C96',
    width: 290,
    height: 80,
    borderRadius: '8%',
    padding: 20,
    marginBottom: 20,
    justifyContent: 'center',
  },

  nameInput: {
    color: 'white',
    fontSize: 20,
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
    color: 'white',
    fontSize: 20,
  },

  buttonContainer: {
    backgroundColor: '#668F80',
    width: 160,
    height: 80,
    borderRadius: '8%',
    marginTop: '40%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const CustomButton = ({ onPress, title }) => (
  <TouchableOpacity onPress={onPress} style={styles.buttonContainer}>
    <Text style={styles.button}>{title}</Text>
  </TouchableOpacity>
);

const USER_KEY = 'user_data';
// Save user info
const saveUserData = async (user) => {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    console.log('User saved:', user);
  } catch (error) {
    console.error('Error saving user:', error);
  }
};

