import { useState, useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from './screens/HomeScreen';
import MainScreen from './screens/MainScreen';
import CreateAvatarScreen from './screens/CreateAvatarScreen';
import SettingsScreen from './screens/SettingsScreen';
import AddTaskScreen from './screens/AddTaskScreen';
import ShopScreen from './screens/ShopScreen';
import InventoryScreen from './screens/InventoryScreen';

const Stack = createNativeStackNavigator();

const USER_KEY = 'user_data';
const loadUserData = async () => {
  try {
    const data = await AsyncStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading user:', error);
    return null;
  }
};

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await loadUserData();
      setInitialRoute(user ? 'Main' : 'Home');
    };
    fetchUser();
  }, []);

  // wait until initial route is found
  if (!initialRoute) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name='Home' component={HomeScreen} />
        <Stack.Screen name='Main' component={MainScreen} />
        <Stack.Screen name='CreateAvatar' component={CreateAvatarScreen} />
        <Stack.Screen name='Settings' component={SettingsScreen} />
        <Stack.Screen name='AddTask' component={AddTaskScreen} />
        <Stack.Screen name='Shop' component={ShopScreen} />
        <Stack.Screen name='Inventory' component={InventoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
