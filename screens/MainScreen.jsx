import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, Image, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function MainScreen() {
  const navigation = useNavigation();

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
            // Change depending on health
            style={styles.greenHealthImage}
          />

          <Image
            source={require('../assets/health_bar.png')}
            style={styles.healthBarImage}
          />
        </View>

        {/* Change to be the user's name and level */}
        <Text style={styles.userName}>John Doe</Text>
        <Text style={styles.userLevel}>Level 3 Wizard</Text>

        {/* Change based on the user's avatar and pet */}
        <Image
          source={require('../assets/avatars/blue_wizard.png')}
          style={styles.avatar}
        />
        <Image
          source={require('../assets/pets/wizard_cat.png')}
          style={styles.pet}
        />

        {/* Change based on max health / user's health */}
        <Text style={styles.hp}>150/150 HP</Text>

        <CustomButton
          title={require('../assets/buttons/shop_button.png')}
          onPress={() => navigation.navigate('Shop')}
          customeStyle={styles.shopButton}
        />

        <CustomButton
          title={require('../assets/buttons/inventory_button.png')}
          onPress={() => navigation.navigate('Inventory')}
          customeStyle={styles.inventoryButton}
        />

        <View style={styles.xpBar}>
          {/* Change XP based on user's xp levels */}
          {/* CAN GOT UP IN  6% INTERVALS*/}
          <View style={[styles.xp, { width: '54%' }]} /> 

          <View style={styles.lineContainer}>
            {Array.from({ length: 16 }).map((_, i) => (
              <View key={i} style={styles.line} />
            ))}
          </View>
        </View>

        <Text style={styles.xpText}>50 XP till next level</Text>

        <View style={styles.intermediate}></View>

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

        <CustomButton
          title={require('../assets/buttons/add_task_button.png')}
          onPress={() => navigation.navigate('AddTask')}
          customeStyle={styles.addTaskButton}
        />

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282e30',
    alignItems: 'center',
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

  task: {
    backgroundColor: '#3B4245',
    width: '90%',
    height: '10%',
    borderRadius: 10,
    margin: '2%',
    boxShadow: '0px 6px #181B1C',
    justifyContent: 'center',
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

  shopButton: {
    position: 'absolute',
    width: 55,
    height: 55,
    top: '30%',
    left: '70%',
  },

  inventoryButton: {
    position: 'absolute',
    width: 55,
    height: 55,
    top: '30%',
    left: '83%',
  },

  addTaskButton: {
    position: 'absolute',
    width: 67,
    height: 67,
    top: '100%',
    left: '78%',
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
