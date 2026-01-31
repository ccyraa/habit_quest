import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';

export default function AddTaskScreen() {
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({});

  const onSubmit = async (data) => {
    const task = {
      id: 1,
      name: data.name,
      notes: data.notes,
      difficulty: data.difficulty,
      icon: data.icon,
      colour: data.colour,
      frequency: data.frequency,
      completed: False,
    };
    await saveUserData(user);

    navigation.navigate('Main');
  };

  const difficultyOptions = [
    { value: 'easy', label: 'Easy (5 XP)' },
    { value: 'medium', label: 'Medium (10 XP)' },
    { value: 'hard', label: 'Hard (15 XP)' },
  ];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView style={{ width: '100%' }}>
          <Text style={styles.headerText}>Add A Task</Text>

          <View style={styles.greyLine}></View>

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
                  placeholder='Name of task: '
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholderTextColor='white'
                />
              </View>
            )}
            name='name'
          />
          {errors.name && (
            <Text style={{ color: 'red' }}>
              Task name must be between 1 and 50 characters
            </Text>
          )}

          <View style={styles.greyLine}></View>

          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <View style={styles.userInputContainer}>
                <Select
                  options={difficultyOptions}
                  onBlur={onBlur}
                  isMulti
                  value={options.find((c) => c.value === value)}
                  onChange={(val) => onChange(val.map((c) => c.value))}
                ></Select>
              </View>
            )}
            name='difficulty'
          />

          <View style={styles.greyLine}></View>

          <CustomButton title='Create' onPress={handleSubmit(onSubmit)} />
        </ScrollView>

        <StatusBar style='auto' />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const CustomButton = ({ onPress, title }) => (
  <TouchableOpacity onPress={onPress} style={styles.buttonContainer}>
    <Text style={styles.button}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282e30',
    alignItems: 'center',
  },

  headerText: {
    color: 'white',
    fontSize: 40,
    top: '20%',
    left: '26%',
    paddingBottom: '16%',
    fontWeight: 600,
  },

  greyLine: {
    backgroundColor: '#3B4245',
    width: '90%',
    height: 5,
    left: '6%',
    top: '5%',
  },

  placeholder: {
    color: '#ffffffff',
    fontSize: 20,
  },

  userInputContainer: {
    backgroundColor: '#406C96',
    width: 330,
    height: 80,
    borderRadius: '8%',
    padding: 20,
    marginBottom: 40,
    justifyContent: 'center',
    top: '12%',
    left: '9%',
  },

  nameInput: {
    color: 'white',
    fontSize: 20,
  },

  multipleChoice: {},

  button: {
    color: 'white',
    fontSize: 23,
  },

  buttonContainer: {
    backgroundColor: '#668F80',
    width: 160,
    height: 80,
    borderRadius: '8%',
    top: '12%',
    left: '29%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
