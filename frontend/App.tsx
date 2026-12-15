// App.tsx
import React, { useContext } from "react";
import { ActivityIndicator, useWindowDimensions, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { AuthContext, AuthProvider } from "./src/context/AuthContext";
import { DroneProvider } from "./src/context/DroneContext";
import { colors, shadow } from "./src/theme";

// Admin screens
import CacaoguardMobileDashboard from "./src/screens/CacaoguardMobileDashboard";
import CacaoguardMobileMonitoring from "./src/screens/CacaoguardMobileMonitoring";
import CacaoguardMobileFarms from "./src/screens/CacaoguardMobileFarms";
import CacaoguardMobileReports from "./src/screens/CacaoguardMobileReports";
import CacaoguardMobileSettings from "./src/screens/CacaoguardMobileSettings";
import CacaoguardMobileUsers from "./src/screens/CacaoguardMobileUsers";
import CacaoguardMobileDrones from "./src/screens/CacaoguardMobileDrones";
import CacaoguardMobileAlerts from "./src/screens/CacaoguardMobileAlerts";
import CacaoguardMobileAdminProfile from "./src/screens/CacaoguardMobileAdminProfile";

// Farmer screens
import CacaoguardMobileFarmerDashboard from "./src/screens/CacaoguardMobileFarmerDashboard";
import CacaoguardMobileFarmerMyfarm from "./src/screens/CacaoguardMobileFarmerMyfarm";
import CacaoguardMobileFarmerAlerts from "./src/screens/CacaoguardMobileFarmerAlerts";
import CacaoguardMobileFarmerProfile from "./src/screens/CacaoguardMobileFarmerProfile";
import CacaoguardMobileFarmDetail from "./src/screens/CacaoguardMobileFarmDetail";
import ScanDetail from "./src/screens/ScanDetail";

// Auth screen (accounts are made by an admin in Users; no self sign-up)
import CacaoguardMobileLogin from "./src/screens/CacaoguardMobileLogin";
import { isAdmin } from "./src/services/api";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

type IconPair = [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap];

// Floating, rounded tab bar that sits above the home indicator. Active tab: filled icon on a light pill.
function useTabScreenOptions(icons: Record<string, IconPair>) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // compact bar: at most 380 wide, centred
  const side = Math.max(16, (width - 380) / 2);
  return ({ route }: any) => ({
    headerShown: false,
    tabBarActiveTintColor: "#FFFFFF",
    tabBarInactiveTintColor: colors.textOnDarkMuted,
    tabBarHideOnKeyboard: true,
    tabBarStyle: {
      position: "absolute" as const,
      left: 0,
      right: 0,
      marginHorizontal: side,
      bottom: Math.max(insets.bottom, 12),
      height: 64,
      backgroundColor: colors.primaryDark,
      borderRadius: 32,
      borderTopWidth: 0,
      paddingTop: 6,
      paddingBottom: 8,
      paddingHorizontal: 6,
      ...shadow.floating,
    },
    tabBarItemStyle: { paddingVertical: 0 },
    tabBarLabelStyle: { fontSize: 10, lineHeight: 14, fontWeight: "700" as const, marginTop: 2 },
    tabBarAllowFontScaling: false,
    tabBarIcon: ({ focused }: any) => {
      const [filled, outline] = icons[route.name] ?? ["ellipse", "ellipse-outline"];
      return (
        <View
          style={{
            width: 40,
            height: 26,
            borderRadius: 13,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: focused ? colors.primarySoft : "transparent",
          }}
        >
          <Ionicons name={focused ? filled : outline} size={18} color={focused ? colors.primary : colors.textOnDarkMuted} />
        </View>
      );
    },
  });
}

// ---------------- ADMIN TABS ----------------
// 4 tabs; Alerts, Profile and Users open from the header as stack pages.
const AdminTabNavigator = () => {
  const screenOptions = useTabScreenOptions({
    Dashboard: ["grid", "grid-outline"],
    Monitor: ["videocam", "videocam-outline"],
    Farm: ["leaf", "leaf-outline"],
    Reports: ["document-text", "document-text-outline"],
  });
  return (
    <Tab.Navigator id="AdminTabs" screenOptions={screenOptions}>
      <Tab.Screen name="Dashboard" component={CacaoguardMobileDashboard} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen name="Monitor" component={CacaoguardMobileMonitoring} />
      <Tab.Screen name="Farm" component={CacaoguardMobileFarms} />
      <Tab.Screen name="Reports" component={CacaoguardMobileReports} />
    </Tab.Navigator>
  );
};

// ---------------- FARMER TABS ----------------
// 4 tabs; Profile opens from the header avatar.
const FarmerTabNavigator = () => {
  const screenOptions = useTabScreenOptions({
    FarmerDashboard: ["grid", "grid-outline"],
    MyFarm: ["leaf", "leaf-outline"],
    History: ["time", "time-outline"],
    Alerts: ["notifications", "notifications-outline"],
  });
  return (
    <Tab.Navigator id="FarmerTabs" screenOptions={screenOptions}>
      <Tab.Screen name="FarmerDashboard" component={CacaoguardMobileFarmerDashboard} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen name="MyFarm" component={CacaoguardMobileFarmerMyfarm} options={{ tabBarLabel: "My Farm" }} />
      <Tab.Screen name="History" component={CacaoguardMobileReports} />
      <Tab.Screen
        name="Alerts"
        component={CacaoguardMobileFarmerAlerts}
        options={{
          tabBarBadge: 2,
          tabBarBadgeStyle: { backgroundColor: colors.danger, fontSize: 10, fontWeight: "700" },
        }}
      />
    </Tab.Navigator>
  );
};

// ---------------- ROOT NAVIGATOR ----------------
// Layout by role: operator, admin and superadmin get the admin tabs (monitoring, missions, reports);
// viewer and farmer get the farmer tabs (watch only). Users and Drones are for admin and superadmin.
function RootNavigator() {
  const { ready, user, userRole } = useContext(AuthContext);
  const navKey = userRole ?? "logged-out";

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      id="Root"
      key={navKey}
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: "slide_from_right" }}
    >
      {userRole === null ? (
        <>
          <Stack.Screen name="Login" component={CacaoguardMobileLogin} />
        </>
      ) : userRole === "admin" ? (
        <>
          <Stack.Screen name="AdminMain" component={AdminTabNavigator} />
          <Stack.Screen name="Alerts" component={CacaoguardMobileAlerts} />
          <Stack.Screen name="Profile" component={CacaoguardMobileAdminProfile} />
          {isAdmin(user) ? <Stack.Screen name="Users" component={CacaoguardMobileUsers} /> : null}
          {isAdmin(user) ? <Stack.Screen name="Drones" component={CacaoguardMobileDrones} /> : null}
          <Stack.Screen name="FarmDetail" component={CacaoguardMobileFarmDetail} />
          <Stack.Screen name="ScanDetail" component={ScanDetail} />
        </>
      ) : (
        <>
          <Stack.Screen name="FarmerMain" component={FarmerTabNavigator} />
          <Stack.Screen name="Profile" component={CacaoguardMobileFarmerProfile} />
          <Stack.Screen name="FarmDetail" component={CacaoguardMobileFarmDetail} />
          <Stack.Screen name="ScanDetail" component={ScanDetail} />
        </>
      )}
    </Stack.Navigator>
  );
}

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.bg, primary: colors.primary, card: colors.surface, text: colors.text },
};

// ---------------- APP ----------------
export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <DroneProvider>
          <NavigationContainer theme={navTheme}>
            <StatusBar style="dark" />
            <RootNavigator />
          </NavigationContainer>
        </DroneProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}