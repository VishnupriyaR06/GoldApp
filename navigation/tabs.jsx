import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import HomeScreen from "../Screens/HomeScreen.jsx";
import Schemes from "../Screens/SchemesScreen.jsx";
import PortfolioScreen from "../Screens/PortFolioScreen.jsx";
import ProfileScreen from "../Screens/ProfileScreen.jsx";
import ShopScreen from "../Screens/Shop.jsx";

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }) => {
  return (
    <TouchableOpacity
      style={{
        top: -30,
        justifyContent: 'center',
        alignItems: 'center',
        ...styles.shadow
      }}
      onPress={onPress}
    >
      <View
        style={{
          width: 70,
          height: 70,
          borderRadius: 35,
          backgroundColor: '#e32f45'
        }}
      >
        {children}
      </View>
    </TouchableOpacity>
  );
};

const Tabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          elevation: 0,
          backgroundColor: '#ffffff',
          borderRadius: 15,
          height: 90,
          ...styles.shadow
        },
      }}
    >
      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', top: 10 }}>
              <Image
                source={require('../assets/home.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                  tintColor: focused ? '#e32f45' : '#748c94'
                }}
              />
              <Text style={{ color: focused ? '#e32f45' : '#748c94', fontSize: 10 }}>HOME</Text>
            </View>
          )
        }}
      />

      {/* SCHEMES */}
      <Tab.Screen
        name="Schemes"
        component={Schemes}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', top: 10 }}>
              <Image
                source={require('../assets/Schemes.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                  tintColor: focused ? '#e32f45' : '#748c94'
                }}
              />
              <Text style={{ color: focused ? '#e32f45' : '#748c94', fontSize: 10 }}>SCHEMES</Text>
            </View>
          )
        }}
      />

      {/* PORTFOLIO */}
      <Tab.Screen
        name="Portfolio"
        component={PortfolioScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/portfolio.png')}
              resizeMode="contain"
              style={{
                width: 28,
                height: 28,
                tintColor: '#fff'
              }}
            />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />

      {/* PROFILE */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', top: 10 }}>
              <Image
                source={require('../assets/profile.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                  tintColor: focused ? '#e32f45' : '#748c94'
                }}
              />
              <Text style={{ color: focused ? '#e32f45' : '#748c94', fontSize: 10 }}>PROFILE</Text>
            </View>
          )
        }}
      />

      {/* SHOP */}
      <Tab.Screen
        name="Shop"
        component={ShopScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', top: 10 }}>
              <Image
                source={require('../assets/shop.png')}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                  tintColor: focused ? '#e32f45' : '#748c94'
                }}
              />
              <Text style={{ color: focused ? '#e32f45' : '#748c94', fontSize: 10 }}>SHOP</Text>
            </View>
          )
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#7F5DF0',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  }
});

export default Tabs;
