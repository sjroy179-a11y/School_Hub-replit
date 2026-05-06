import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Linking, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

export default function TeachersScreen() {
  const colors = useColors();
  const { teachers } = useSchool();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} showsVerticalScrollIndicator={false}>
      {teachers.map(t => (
        <View key={t.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary + "18" }]}>
            <Text style={[styles.avatarText, { color: colors.primary }]}>{t.name[0]}</Text>
          </View>
          <View style={styles.info}>
            <Text style={[styles.name, { color: colors.foreground }]}>{t.name}</Text>
            <View style={[styles.subjectBadge, { backgroundColor: colors.primary + "18" }]}>
              <Text style={[styles.subjectText, { color: colors.primary }]}>{t.subject}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.primary }]} onPress={() => Linking.openURL(`mailto:${t.email}`)} activeOpacity={0.8}>
                <Feather name="mail" size={15} color="#fff" />
                <Text style={styles.actionText}>Email</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.success }]} onPress={() => Linking.openURL(`tel:${t.phone}`)} activeOpacity={0.8}>
                <Feather name="phone" size={15} color="#fff" />
                <Text style={styles.actionText}>Call</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  card: { flexDirection: "row", borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 12, gap: 14 },
  avatar: { width: 50, height: 50, borderRadius: 25, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 20, fontFamily: "Inter_700Bold" },
  info: { flex: 1, gap: 8 },
  name: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  subjectBadge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  subjectText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  actions: { flexDirection: "row", gap: 8 },
  actionBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  actionText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
});
