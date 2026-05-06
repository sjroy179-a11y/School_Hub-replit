import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

type MenuItem = { icon: string; label: string; sub: string; route: string; color: string };

export default function MoreScreen() {
  const colors = useColors();
  const router = useRouter();
  const { profile, isAdmin } = useSchool();

  const initials = profile.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);

  const items: MenuItem[] = [
    { icon: "users", label: "Teacher Contact", sub: "Find and contact your teachers", route: "/teachers", color: "#8B5CF6" },
    { icon: "book", label: "Notebook Status", sub: "Check which notebooks are reviewed", route: "/notebooks", color: "#06B6D4" },
    { icon: "calendar", label: "Attendance & Notices", sub: "View your attendance and school news", route: "/attendance", color: "#10B981" },
    { icon: "user", label: "Student Profile", sub: "Edit your name, class, and roll number", route: "/profile", color: "#F59E0B" },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 67 + 16 }]} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={[styles.profileCard, { backgroundColor: colors.primary }]} onPress={() => router.push("/profile")} activeOpacity={0.85}>
        <View style={styles.avatar}>
          {initials ? (
            <Text style={styles.avatarText}>{initials}</Text>
          ) : (
            <Feather name="user" size={24} color="#fff" />
          )}
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{profile.name || "Set your name"}</Text>
          <Text style={styles.profileSub}>
            {profile.className && profile.section ? `${profile.className} — Sec ${profile.section}` : profile.className || "Tap to edit profile"}
          </Text>
        </View>
        <Feather name="chevron-right" size={20} color="rgba(255,255,255,0.7)" />
      </TouchableOpacity>

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>QUICK ACCESS</Text>
      <View style={[styles.menuGroup, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {items.map((item, idx) => (
          <TouchableOpacity key={item.route} style={[styles.menuItem, idx < items.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]} onPress={() => router.push(item.route as any)} activeOpacity={0.7}>
            <View style={[styles.menuIcon, { backgroundColor: item.color + "18" }]}>
              <Feather name={item.icon as any} size={18} color={item.color} />
            </View>
            <View style={styles.menuText}>
              <Text style={[styles.menuLabel, { color: colors.foreground }]}>{item.label}</Text>
              <Text style={[styles.menuSub, { color: colors.mutedForeground }]}>{item.sub}</Text>
            </View>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground, marginTop: 20 }]}>ADMINISTRATION</Text>
      <View style={[styles.menuGroup, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/admin")} activeOpacity={0.7}>
          <View style={[styles.menuIcon, { backgroundColor: colors.destructive + "18" }]}>
            <Feather name="shield" size={18} color={colors.destructive} />
          </View>
          <View style={styles.menuText}>
            <Text style={[styles.menuLabel, { color: colors.foreground }]}>Admin Portal</Text>
            <Text style={[styles.menuSub, { color: colors.mutedForeground }]}>{isAdmin ? "Logged in as staff" : "Staff login required"}</Text>
          </View>
          <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  profileCard: { flexDirection: "row", alignItems: "center", borderRadius: 14, padding: 16, marginBottom: 20, gap: 14 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#fff", fontSize: 18, fontFamily: "Inter_700Bold" },
  profileInfo: { flex: 1 },
  profileName: { color: "#fff", fontSize: 17, fontFamily: "Inter_600SemiBold" },
  profileSub: { color: "rgba(255,255,255,0.75)", fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1, marginBottom: 8 },
  menuGroup: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  menuItem: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  menuIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  menuText: { flex: 1, gap: 2 },
  menuLabel: { fontSize: 15, fontFamily: "Inter_500Medium" },
  menuSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
