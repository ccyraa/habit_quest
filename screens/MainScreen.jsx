import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  View,
  ScrollView,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function MainScreen() {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [level, setLevel] = useState(0);
  const [userClass, setUserClass] = useState('');
  const [health, setHealth] = useState(0);
  const [xp, setXp] = useState(0);
  const [maxHealth, setMaxHealth] = useState(0);
  const [maxXp, setMaxXp] = useState(0);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchDetails = async () => {
      const user = await loadUserData();
      if (user) {
        setName(user.name);
        setLevel(user.level);
        setUserClass(user.class);
        setHealth(user.health);
        setXp(user.xp);
        setMaxHealth(user.max_health);
        setMaxXp(user.max_xp);
        setTasks(user.tasks);
      }
    };

    fetchDetails();
  }, []);

  const xpRemaining = maxXp - xp;
  const xpPercentage = (xp / maxXp) * 100;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Image
          source={require('../assets/mountain_header.png')}
          style={styles.headerImage}
        />

        <View style={styles.healthBarContainer}>
          <Image
            source={require('../assets/green_health.png')}
            style={styles.greenHealthImage}
          />

          <Image
            source={require('../assets/health_bar.png')}
            style={styles.healthBarImage}
          />
        </View>

        <Text style={styles.userName}>{name ? name : 'Error'}</Text>
        <Text style={styles.userLevel}>
          Level {level ? level : '-99'} {userClass ? userClass : 'Wizard'}
        </Text>

        <Image
          source={require('../assets/avatars/blue_wizard.png')}
          style={styles.avatar}
        />
        <Image
          source={require('../assets/pets/wizard_cat.png')}
          style={styles.pet}
        />

        <Text style={styles.hp}>
          {health ? health : '-99'}/{maxHealth ? maxHealth : '-99'} HP
        </Text>

        <View style={styles.xpBar}>
          <View style={[styles.xp, { width: `${xpPercentage}%` }]} />

          <View style={styles.lineContainer}>
            {Array.from({ length: 16 }).map((_, i) => (
              <View key={i} style={styles.line} />
            ))}
          </View>
        </View>

        <Text style={styles.xpText}>
          {xpRemaining ? xpRemaining : '-99'} XP till next level
        </Text>

        <View style={styles.intermediate}></View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.task}>
            {/* Change icon color, task and pic */}
            <View style={styles.taskIconCircle}>
              <Image
                style={styles.taskIcon}
                source={require('../assets/icons/water_icon.png')}
              />
            </View>
            <Text style={styles.taskText}>Drink 2L of Water</Text>
            <Image
              style={styles.taskArrow}
              source={require('../assets/task_arrow.png')}
            />
          </View>

          {tasks.map((task, index) => (
            <View key={task.id ?? index} style={styles.task}>
              <View
                style={[
                  styles.taskIconCircle,
                  { backgroundColor: `${task.colour}` },
                ]}
              >
                <Image style={styles.taskIcon} source={task.icon} />
              </View>
              <Text style={styles.taskText}>{task.name}</Text>
              <Image
                style={styles.taskArrow}
                source={require('../assets/task_arrow.png')}
              />
            </View>
          ))}

          <View style={styles.bottomPadding}></View>
        </ScrollView>

        <View style={styles.navBar}>
          <CustomButton
            title={require('../assets/buttons/home_button.png')}
            onPress={() => navigation.navigate('Main')}
            customeStyle={styles.homeButton}
          />

          <CustomButton
            title={require('../assets/buttons/shop_button2.png')}
            onPress={() => navigation.navigate('Shop')}
            customeStyle={styles.shopButton}
          />

          <View style={styles.addTastEmph}>
            <CustomButton
              title={require('../assets/buttons/add_task_button2.png')}
              onPress={() => navigation.navigate('AddTask')}
              customeStyle={styles.addTaskButton}
            />
          </View>

          <CustomButton
            title={require('../assets/buttons/profile_button.png')}
            onPress={() => navigation.navigate('Home')}
            customeStyle={styles.profileButton}
          />

          <CustomButton
            title={require('../assets/buttons/settings_button.png')}
            onPress={() => navigation.navigate('Settings')}
            customeStyle={styles.settingsButton}
          />
        </View>

        <StatusBar style='auto' />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const CustomButton = ({ onPress, title, customeStyle }) => (
  <TouchableOpacity onPress={onPress} style={customeStyle}>
    <Image source={title} style={{ width: '100%', height: '100%' }} />
  </TouchableOpacity>
);

const USER_KEY = 'user_data';
// Load user info
const loadUserData = async () => {
  try {
    const data = await AsyncStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading user:', error);
    return null;
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282e30',
    alignItems: 'center',
  },

  bottomPadding: {
    width: '100%',
    height: 80,
  },

  navBar: {
    width: '100%',
    height: '12%',
    position: 'absolute',
    backgroundColor: '#3B4245',
    bottom: 0,
    right: 0,
    left: 0,
    boxShadow: '0px 0px 1px 6px #181B1C',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  addTastEmph: {
    backgroundColor: '#282e30',
    width: '18%',
    height: '50%',
    borderRadius: 12,
    marginBottom: '7%',
  },

  addTaskButton: {
    width: '80%',
    height: '80%',
    marginLeft: '10%',
    marginTop: '6%',
  },

  homeButton: {
    width: '10%',
    height: '50%',
    marginBottom: '8%',
    right: '15%',
  },

  shopButton: {
    width: '10%',
    height: '50%',
    marginBottom: '8%',
    right: '7%',
  },

  profileButton: {
    width: '11%',
    height: '44%',
    marginBottom: '6%',
    left: '6%',
  },

  settingsButton: {
    width: '11%',
    height: '44%',
    marginBottom: '6%',
    left: '13%',
  },

  xpBar: {
    width: '54.8%',
    height: '2.5%',
    backgroundColor: '#B4D1DC',
    position: 'absolute',
    top: '41%',
    overflow: 'hidden',
  },

  xp: {
    backgroundColor: '#6156E0',
    height: '100%',
  },

  lineContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: '100%',
  },

  line: {
    width: 3,
    backgroundColor: '#282e30',
    height: '100%',
  },

  xpText: {
    color: 'white',
    position: 'absolute',
    top: '44%',
    fontSize: 12,
  },

  intermediate: {
    marginTop: '55%',
  },

  taskArrow: {
    width: '10%',
    height: '50%',
    marginLeft: '86%',
    position: 'absolute',
  },

  taskIconCircle: {
    backgroundColor: '#17B6F6',
    height: 60,
    width: 60,
    borderRadius: 100,
    marginLeft: '2%',
    position: 'absolute',
    padding: 8,
  },

  taskIcon: {
    width: '100%',
    height: '100%',
  },

  taskText: {
    color: 'white',
    marginLeft: '25%',
    fontSize: 20,
  },

  scrollView: {
    width: '100%',
  },

  task: {
    backgroundColor: '#3B4245',
    width: '88%',
    height: 80,
    borderRadius: 10,
    margin: '2%',
    boxShadow: '0px 6px #181B1C',
    justifyContent: 'center',
    marginLeft: '6%',
  },

  healthBarContainer: {
    position: 'relative',
    left: 0,
  },

  hp: {
    color: 'white',
    marginLeft: '48%',
    fontSize: 12,
  },

  healthBarImage: {
    width: 150,
    height: 40,
    position: 'absolute',
    marginTop: '7.6%',
    marginLeft: '3.4%',
  },

  greenHealthImage: {
    width: 160, // max health = 160
    height: 34,
    position: 'absolute',
    resizeMode: 'stretch',
    marginTop: '8%',
    marginLeft: '5%',
  },

  userName: {
    color: 'white',
    fontSize: 30,
    right: 120,
    top: 30,
    marginLeft: 20,
  },

  userLevel: {
    color: 'white',
    fontSize: 18,
    right: 120,
    top: 30,
    marginLeft: 20,
    marginTop: 10,
  },

  headerImage: {
    height: 300,
    resizeMode: 'contain',
    position: 'absolute',
  },

  avatar: {
    width: '24%',
    height: '14%',
    position: 'absolute',
    marginTop: '48%',
    marginRight: '70%',
  },

  pet: {
    width: '15%',
    height: '9%',
    position: 'absolute',
    marginTop: '56%',
    marginRight: '30%',
  },
});
