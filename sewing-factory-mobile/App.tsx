import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

// Screens
import DashboardScreen from './src/screens/DashboardScreen';
import ProductionScreen from './src/screens/ProductionScreen';
import FinanceScreen from './src/screens/FinanceScreen';
import PersonnelScreen from './src/screens/PersonnelScreen';
import QRScannerScreen from './src/screens/QRScannerScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0f172a' }}>
      <StatusBar style="light" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#1e293b',
              borderTopColor: '#334155',
              height: 70,
              paddingBottom: 10,
              paddingTop: 10,
            },
            tabBarActiveTintColor: '#818cf8',
            tabBarInactiveTintColor: '#64748b',
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
            },
          }}
        >
          <Tab.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{
              tabBarLabel: 'Главная',
              tabBarIcon: ({ color, size }) => (
                <View style={{ fontSize: size, color }}>📊</View>
              ),
            }}
          />
          <Tab.Screen
            name="Production"
            component={ProductionScreen}
            options={{
              tabBarLabel: 'Производство',
              tabBarIcon: ({ color, size }) => (
                <View style={{ fontSize: size, color }}>🏭</View>
              ),
            }}
          />
          <Tab.Screen
            name="Finance"
            component={FinanceScreen}
            options={{
              tabBarLabel: 'Финансы',
              tabBarIcon: ({ color, size }) => (
                <View style={{ fontSize: size, color }}>💰</View>
              ),
            }}
          />
          <Tab.Screen
            name="Personnel"
            component={PersonnelScreen}
            options={{
              tabBarLabel: 'Кадры',
              tabBarIcon: ({ color, size }) => (
                <View style={{ fontSize: size, color }}>👥</View>
              ),
            }}
          />
          <Tab.Screen
            name="QRScanner"
            component={QRScannerScreen}
            options={{
              tabBarLabel: 'Вход',
              tabBarIcon: ({ color, size }) => (
                <View style={{ fontSize: size, color }}>📱</View>
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}