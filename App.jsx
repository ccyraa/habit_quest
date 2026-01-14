import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import MainScreen from './screens/MainScreen';
import CreateAvatarScreen from './screens/CreateAvatarScreen';
import SettingsScreen from './screens/SettingsScreen';
import AddTaskScreen from './screens/AddTaskScreen';
import ShopScreen from './screens/ShopScreen';
import InventoryScreen from './screens/InventoryScreen';

const RootStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: HomeScreen,
      options: { headerShown: false },
    },
    Main: {
      screen: MainScreen,
      options: { headerShown: false },
    },
    CreateAvatar: {
      screen: CreateAvatarScreen,
      options: { headerShown: false },
    },
    Settings: {
      screen: SettingsScreen,
      options: { headerShown: false },
    },
    AddTask: {
      screen: AddTaskScreen,
      options: { headerShown: false },
    },
    Shop: {
      screen: ShopScreen,
      options: { headerShown: false },
    },
    Inventory: {
      screen: InventoryScreen,
      options: { headerShown: false },
    }
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return (
    <>
      <Navigation />
    </>
  );
}
