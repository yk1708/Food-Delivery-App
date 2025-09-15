import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';
import CartScreen from "../screens/CartScreen";
import BuyDetailsScreen from "../screens/BuyDetailsScreen";
// import DeliveryDetailsScreen from "../screens/DeliveryDetailsScreen";
// import SupportScreen from "../screens/SupportScreen";
import BannerDetailsScreen from '../screens/BannerDetailsScreen';


const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Cart') iconName = 'bicycle';
          else if (route.name === 'Buy') iconName = 'refresh';
          else if (route.name === 'BannerDetails') iconName = 'restaurant';
          else if (route.name === 'Support') iconName = 'play-circle';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF6B00',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Buy" component={BuyDetailsScreen} />
      <Tab.Screen name="BannerDetails" component={BannerDetailsScreen} /> 
    </Tab.Navigator>
  );
}
