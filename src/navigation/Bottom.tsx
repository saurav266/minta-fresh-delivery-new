import React from 'react';
import { Animated, StyleSheet, Text, View, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';

import PocketsScreen from '../screens/tabs/Pockets';
import HomeScreen from '../screens/tabs/Home';
import ProfileScreen from '../screens/tabs/Profile';
import Notification from '../screens/tabs/Notification';
import { COLORS } from '../themes/theme';
import { AppNavigation } from '../types/type';
import DeliveriesScreen from '../screens/tabs/Deliveryies';

export type RootTabParamList = {
  Home: undefined;
  Pockets: undefined;
  Notification: undefined;
  Profile: undefined;
  Deliveryies: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const BottomTab = ({ navigation }: AppNavigation) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: string = '';

            switch (route.name) {
              case 'Home':
                iconName = 'home';
                break;
              case 'Pockets':
                iconName = 'wallet';
                break;
              case 'Deliveryies':
                iconName = 'delivery-dining';
                break;
              case 'Notification':
                iconName = 'notifications';
                break;
              case 'Profile':
                iconName = 'person';
                break;
              default:
                iconName = 'circle';
            }

            return (
              <Animated.View
                style={[
                  styles.iconContainer,
                  { transform: [{ scale: focused ? 1.2 : 1 }] },
                ]}>
                <MaterialIcons name={iconName} size={size} color={color} />
              </Animated.View>
            );
          },
          tabBarLabel: ({ color }) => (
            <Text style={[styles.tabLabel, { color }]}>{route.name}</Text>
          ),
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.muted,
          tabBarStyle: styles.tabBar,
          tabBarItemStyle: styles.tabBarItem,
        })}>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Pockets" component={PocketsScreen} />
        <Tab.Screen name="Deliveryies" component={DeliveriesScreen} />
        <Tab.Screen name="Notification" component={Notification} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 8,
    // ✅ Add safe bottom padding for iOS gesture area
    paddingBottom: Platform.OS === 'ios' ? 25 : 10,
    height: Platform.OS === 'ios' ? 85 : 70,
    shadowColor: COLORS.textPrimary,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderTopWidth: 0,
    position: 'absolute', // ✅ keeps it floating above gestures
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabBarItem: {
    paddingVertical: 4,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
});

export default BottomTab;
