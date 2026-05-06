import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import colors from "@/constants/colors";

export default function AdminLayout() {
  const scheme = useColorScheme();
  const palette = scheme === "dark" ? colors.dark : colors.light;

  return (
    <Stack
      screenOptions={{
        headerBackTitle: "Back",
        headerStyle: { backgroundColor: palette.card },
        headerTintColor: palette.primary,
        headerTitleStyle: { color: palette.foreground, fontFamily: "Inter_600SemiBold" },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: palette.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Admin Portal" }} />
      <Stack.Screen name="homework" options={{ title: "Manage Homework" }} />
      <Stack.Screen name="notebooks" options={{ title: "Notebook Status" }} />
      <Stack.Screen name="fees" options={{ title: "Manage Fees" }} />
      <Stack.Screen name="notices" options={{ title: "Post Notices" }} />
    </Stack>
  );
}
