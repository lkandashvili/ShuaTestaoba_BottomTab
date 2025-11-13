import { Tabs } from "expo-router";
import { FavouritesProvider } from "./context/FavouritesContext";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <FavouritesProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "red",
          tabBarInactiveTintColor: "gray",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Products",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="favourites"
          options={{
            title: "Favourites",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="heart-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="alert"
          options={{
            title: "Alert",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="alert-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="info"
          options={{
            title: "Info",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="info-outline" color={color} size={size} />
            ),
          }}
        />

      </Tabs>
    </FavouritesProvider>
  );
}
