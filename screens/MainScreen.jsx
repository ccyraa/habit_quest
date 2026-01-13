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
            style={styles.greenHealthImage} // change depending on health
          />

          <Image
            source={require('../assets/health_bar.png')}
            style={styles.healthBarImage}
          />
        </View>

        {/* Change to be the user's name and level */}
        <Text style={styles.userName}>John Doe</Text>
        <Text style={styles.userLevel}>Level 3 Wizard</Text>

        {/* Change based on max health / user's health */}
        <Text style={styles.hp}>150/150 HP</Text>

        <CustomButton
          title={require('../assets/shop_button.png')}
          onPress={() => navigation.navigate('CreateAvatar')}
          customeStyle={styles.shopButton}
        />

        <CustomButton
          title={require('../assets/inventory_button.png')}
          onPress={() => navigation.navigate('CreateAvatar')}
          customeStyle={styles.inventoryButton}
        />
        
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
    width: 55,
    height: 55,
    marginTop: '60%',
    marginLeft: '70%'
  },

  inventoryButton: {
    width: 55,
    height: 55,
    marginTop: '60%',
    marginLeft: '83%'
  },

  buttonContainer: {
    justifyContent: 'flex-end',
    position: 'absolute'
  },
});

const CustomButton = ({ onPress, title, customeStyle }) => (
  <TouchableOpacity onPress={onPress} style={styles.buttonContainer}>
    <Image source={title} style={customeStyle} />
  </TouchableOpacity>
);
