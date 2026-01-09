import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import MainScreen from './screens/MainScreen';
import CreateAvatarScreen from './screens/CreateAvatarScreen';
import SettingsScreen from './screens/SettingsScreen';

function HomeScreenFunc() {
  return <HomeScreen />;
}

function MainScreenFunc() {
  return <MainScreen />;
}

function CreateAvatarScreenFunc() {
  return <CreateAvatarScreen />;
}

function SettingsScreenFunc() {
  return <SettingsScreen />;
}

const RootStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: HomeScreenFunc,
      options: { headerShown: false },
    },
    Main: {
      screen: MainScreenFunc,
      options: { headerShown: false },
    },
    CreateAvatar: {
      screen: CreateAvatarScreenFunc,
      options: { headerShown: false },
    },
    Settings: {
      screen: SettingsScreenFunc,
      options: { headerShown: false },
    },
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
