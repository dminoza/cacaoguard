// App.tsx
import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { AuthContext, AuthProvider } from "./src/context/AuthContext";

// Admin screens
import CacaoguardMobileDashboard from "./src/screens/CacaoguardMobileDashboard";
import CacaoguardMobileMonitoring from "./src/screens/CacaoguardMobileMonitoring";
import CacaoguardMobileFarms from "./src/screens/CacaoguardMobileFarms";
import CacaoguardMobileReports from "./src/screens/CacaoguardMobileReports";
import CacaoguardMobileSettings from "./src/screens/CacaoguardMobileSettings";
import CacaoguardMobileUsers from "./src/screens/CacaoguardMobileUsers";
import CacaoguardMobileAlerts from "./src/screens/CacaoguardMobileAlerts";
import CacaoguardMobileAdminProfile from "./src/screens/CacaoguardMobileAdminProfile";

// Farmer screens
import CacaoguardMobileFarmerDashboard from "./src/screens/CacaoguardMobileFarmerDashboard";
import CacaoguardMobileFarmerMyfarm from "./src/screens/CacaoguardMobileFarmerMyfarm";
import CacaoguardMobileFarmerScanhistory from "./src/screens/CacaoguardMobileFarmerScanhistory";
import CacaoguardMobileFarmerAlerts from "./src/screens/CacaoguardMobileFarmerAlerts";
import CacaoguardMobileFarmerProfile from "./src/screens/CacaoguardMobileFarmerProfile";
import CacaoguardMobileFarmDetail from "./src/screens/CacaoguardMobileFarmDetail";
import ScanDetail from "./src/screens/ScanDetail";

// Auth screens
import CacaoguardMobileLogin from "./src/screens/CacaoguardMobileLogin";
import CacaoguardMobileSignup from "./src/screens/CacaoguardMobileSignup";
import CacaoguardMobileForgotPassword from "./src/screens/CacaoguardMobileForgotPassword";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const floatingTabBarStyle = {
  position: "absolute" as const,
  left: 16,
  right: 16,
  bottom: 16,
  height: 72,
  backgroundColor: "#1D3027",
  borderRadius: 36,
  borderTopWidth: 0,
  paddingTop: 10,
  paddingBottom: 10,
  elevation: 10,
  shadowColor: "#000",
  shadowOpacity: 0.2,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 6 },
};

const makeScreenOptions = (icons: Record<string, keyof typeof Ionicons.glyphMap>) =>
  ({ route }: any) => ({
    headerShown: false,
    tabBarActiveTintColor: "#FFFFFF",
    tabBarInactiveTintColor: "#A9B8AE",
    tabBarStyle: floatingTabBarStyle,
    tabBarLabelStyle: { fontSize: 10, fontWeight: "600" as const },
    tabBarIcon: ({ color, focused }: any) => (
      <Ionicons name={icons[route.name] ?? "ellipse"} size={20} color={color} />
    ),
  });

// ---------------- ADMIN TABS ----------------
// 7 tabs: Dashboard, Monitor, Farm, Reports, Users, Alerts, Profile
const AdminTabNavigator = () => (
  <Tab.Navigator
    screenOptions={makeScreenOptions({
      Dashboard: "grid",
      Monitor: "pulse",
      Farm: "leaf",
      Reports: "document-text",
      Users: "people",
      Alerts: "notifications",
      Profile: "person-circle",
    })}
  >
    <Tab.Screen name="Dashboard" component={CacaoguardMobileDashboard} />
    <Tab.Screen name="Monitor" component={CacaoguardMobileMonitoring} />
    <Tab.Screen name="Farm" component={CacaoguardMobileFarms} />
    <Tab.Screen name="Reports" component={CacaoguardMobileReports} />
    <Tab.Screen name="Users" component={CacaoguardMobileUsers} />
    <Tab.Screen name="Alerts" component={CacaoguardMobileAlerts} />
    <Tab.Screen
      name="Profile"
      component={CacaoguardMobileAdminProfile}
      options={{ tabBarLabel: "Profile" }}
    />
  </Tab.Navigator>
);

// ---------------- FARMER TABS ----------------
const FarmerTabNavigator = () => (
  <Tab.Navigator
    screenOptions={makeScreenOptions({
      FarmerDashboard: "grid",
      MyFarm: "leaf",
      History: "time",
      Alerts: "notifications",
      Profile: "person-circle",
    })}
  >
    <Tab.Screen
      name="FarmerDashboard"
      component={CacaoguardMobileFarmerDashboard}
      options={{ tabBarLabel: "Dashboard" }}
    />
    <Tab.Screen
      name="MyFarm"
      component={CacaoguardMobileFarmerMyfarm}
      options={{ tabBarLabel: "My Farm" }}
    />
    <Tab.Screen
      name="History"
      component={CacaoguardMobileFarmerScanhistory}
      options={{ tabBarLabel: "History" }}
    />
    <Tab.Screen
      name="Alerts"
      component={CacaoguardMobileFarmerAlerts}
      options={{ tabBarLabel: "Alerts", tabBarBadge: 2 }}
    />
    <Tab.Screen
      name="Profile"
      component={CacaoguardMobileFarmerProfile}
      options={{ tabBarLabel: "Profile" }}
    />
  </Tab.Navigator>
);

// ---------------- ROOT NAVIGATOR ----------------
function RootNavigator() {
  const { userRole } = useContext(AuthContext);
  const navKey = userRole ?? "logged-out";

  return (
    <Stack.Navigator key={navKey} screenOptions={{ headerShown: false }}>
      {userRole === null ? (
        <>
          <Stack.Screen name="Login" component={CacaoguardMobileLogin} />
          <Stack.Screen name="Signup" component={CacaoguardMobileSignup} />
          <Stack.Screen
            name="ForgotPassword"
            component={CacaoguardMobileForgotPassword}
          />
        </>
      ) : userRole === "admin" ? (
        <>
          <Stack.Screen name="AdminMain" component={AdminTabNavigator} />
          <Stack.Screen name="FarmDetail" component={CacaoguardMobileFarmDetail} />
          <Stack.Screen name="ScanDetail" component={ScanDetail} />
        </>
      ) : (
        <>
          <Stack.Screen name="FarmerMain" component={FarmerTabNavigator} />
          <Stack.Screen name="FarmDetail" component={CacaoguardMobileFarmDetail} />
          <Stack.Screen name="ScanDetail" component={ScanDetail} />
        </>
      )}
    </Stack.Navigator>
  );
}

// ---------------- APP ----------------
export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}