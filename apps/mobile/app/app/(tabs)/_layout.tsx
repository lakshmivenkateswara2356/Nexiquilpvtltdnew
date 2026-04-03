import { Tabs } from "expo-router";
import React from "react";
import { BlurView } from "expo-blur";
import { View, StyleSheet, Text } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

function TabBarBackground() {
  return (
    <BlurView
      intensity={22}
      tint="dark"
      style={[
        StyleSheet.absoluteFill,
        { borderRadius: 44, overflow: "hidden" },
      ]}
    />
  );
}

function TabItem({ focused, icon, label, isCenter }: any) {
  return (
    <View style={styles.tabItem}>
      <View
        style={[
          styles.iconWrapper,
          focused && !isCenter && styles.activePill,
          isCenter && styles.centerButton,
        ]}
      >
        {icon}

        {!isCenter && (
          <Text style={[styles.label, focused && styles.activeLabel]}>
            {label}
          </Text>
        )}
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarBackground: () => <TabBarBackground />,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.itemSpacing,
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              label="Home"
              icon={
                <Ionicons name="home-outline" size={22} color="#fff" />
              }
            />
          ),
        }}
      />

      {/* FOOD (CENTER BUTTON) */}
      <Tabs.Screen
        name="food"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              label="Food"
              icon={
                <MaterialCommunityIcons
                  name="silverware-fork-knife"
                  size={22}
                  color="#fff"
                />
              }
            />
          ),
        }}
      />

      {/* APPOINTMENT */}
      <Tabs.Screen
        name="appointment"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              label="Appointment"
              icon={
                <Ionicons
                  name="calendar-outline"
                  size={22}
                  color="#fff"
                />
              }
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 25,
    left: 60,
    right: 60,
    height: 74,
    borderRadius: 40,
    backgroundColor: "rgba(70, 109, 129, 0.43)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.72)",
    shadowColor: "#000000aa",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    
  },

  itemSpacing: {
    flex: 1,
  },

  tabItem: {
    alignItems: "center",
    justifyContent: "center",
  },

  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    height: 53,
    width: 88,
    paddingVertical: 6,
    paddingHorizontal: 5,
    top: 18,
    borderRadius: 44,
  },

  activePill: {
    backgroundColor: "#2f87b8",
  },

  label: {
    color: "#fff",
    fontSize: 12,
    marginTop: 2,
    fontFamily: "montserrat-regular",
  },

  activeLabel: {
    fontWeight: "600",
  },

  centerButton: {
  
    height: 60,
    width: 60,
    borderRadius: 30,
   
    
  },
});