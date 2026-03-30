import {
  View,
  Image,
  StyleSheet,
  StatusBar,
  AppState,
  Linking,
} from "react-native";
import React, { useEffect, useState } from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { navigationRef, replace } from "./navigationRef";
import { AppProvider } from "./src/context/AppContext";

import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import AddPlannerScreen from "./src/screens/AddPlannerScreen";
import StatsScreen from "./src/screens/StatsScreen";
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const stats = require("./assets/tab/stats.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size, focused }) => {
          let icon;
          const iconColor = focused ? "#fff" : "#555";

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "Stats") {
            icon = stats;
          } else if (route.name === "Settings") {
            icon = settings;
          }

          return (
            <View style={styles.iconWrapper}>
              <Image
                source={icon}
                style={[styles.icon, { tintColor: iconColor }]}
              />
            </View>
          );
        },
        tabBarActiveTintColor: "#34C759",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarShowLabel: true,
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ headerShown: false, tabBarLabel: "Home" }}
      />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ headerShown: false, tabBarLabel: 'Stats', }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false, tabBarLabel: 'Settings', }} />
    </Tab.Navigator>
  );
};

export default function App() {
  useEffect(() => {
    const handleDeepLink = (url: string | null) => {
      if (!url || (globalThis as any).__deeplinkRedirected) return;

      (globalThis as any).__deeplinkRedirected = true;
      replace("Preview");
    };

    Linking.getInitialURL().then(handleDeepLink);

    const subscription = Linking.addEventListener("url", ({ url }) => {
      handleDeepLink(url);
    });

    return () => subscription.remove();
  }, []);

  return (
    <AppProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="transparent"
          translucent
        />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen
            name="Preview"
            component={PreviewScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Home"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="AddPlanner"
            component={AddPlannerScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#121212",
    position: "absolute",
    height: 90,
  },
  iconWrapper: {
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
    width: 100,
    height: 55,
    borderRadius: 80,
  },
  icon: {
    resizeMode: "contain",
    marginBottom: 30,
    // color: '#7B7B7D',
    height: 24,
    width: 24,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
    color: "#99A1AF",
  },
});
