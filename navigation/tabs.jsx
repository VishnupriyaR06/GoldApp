import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import HomeScreen from "../Screens/HomeScreen.jsx";
import SchemesScreen from "../Screens/SchemesScreen.jsx";
import PortfolioScreen from "../Screens/PortFolioScreen.jsx";
import ProfileScreen from "../Screens/ProfileScreen.jsx";
import ShopScreen from "../Screens/Shop.jsx";
import CurvedBottomBar from "../navigation/Curvedbottombar.jsx";
// import GoldShopScreen from "../Screens/GoldShopScreen.jsx";

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }) => {
  return (
    <TouchableOpacity
      style={{
        top: -50,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onPress={onPress}
    >
    <View
  style={{
    width: 75,
    height: 75,
    borderRadius: 50,
    backgroundColor: "#ffffff",
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "grey",
    elevation: 5,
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

        // REMOVE DEFAULT BACKGROUND
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          elevation: 0,
          borderTopWidth: 0,
        },

        // ADD CURVED SVG BACKGROUND
        tabBarBackground: () => <CurvedBottomBar />,
      }}
    >
      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', top: 5 }}>
              <Image
                source={require('../assets/home.png')}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? '#4A626C' : '#8FA3A9'
                }}
              />
              <Text style={{ fontSize: 10, color: focused ? '#4A626C' : '#8FA3A9' }}>Home</Text>
            </View>
          )
        }}
      />

      {/* Portfolio */}
      <Tab.Screen
        name="PortfolioScreen"
        component={PortfolioScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', top: 2 }}>
              <Image
                source={require('../assets/residents.png')}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? '#4A626C' : '#8FA3A9'
                }}
              />
              <Text style={{ fontSize: 10, color: focused ? '#4A626C' : '#8FA3A9' }}>Portfolio</Text>
            </View>
          )
        }}
      />

      {/* SHOP (CENTER FLOAT BUTTON) */}
      <Tab.Screen
        name="SHOP"
        component={ShopScreen}
        options={{
          tabBarIcon: () => (
            <Image
              source={require('../assets/scanicon.png')}
              style={{ width: 30, height: 30, tintColor: '#4A626C' }}
            />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />
      {/* SCHEMES */}
      <Tab.Screen
        name="SCHEMES"
        component={SchemesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', top: 5 }}>
              <Image
                source={require('../assets/profile.png')}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? '#4A626C' : '#8FA3A9'
                }}
              />
              <Text style={{ fontSize: 10, color: focused ? '#4A626C' : '#8FA3A9' }}>SCHEMES</Text>
            </View>
          )
        }}
      />

      {/* PROFILE*/}
      <Tab.Screen
        name="PROFILE"
        component={ ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', top: 5 }}>
              <Image
                source={require('../assets/shop.png')}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? '#4A626C' : '#8FA3A9'
                }}
              />
              <Text style={{ fontSize: 10, color: focused ? '#4A626C' : '#8FA3A9' }}>PROFILE</Text>
            </View>
          )
        }}
      />

    </Tab.Navigator>
  );
};

export default Tabs;
