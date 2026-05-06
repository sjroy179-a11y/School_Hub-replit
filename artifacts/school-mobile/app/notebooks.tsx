import { ScrollView, View, Text, StyleSheet, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

const STATUS = {
  Checked: { icon: "check-circle", color: "#22C55E" },
  Pending: { icon: "clock", color: "#F59E0B" },
  "Needs Attention": { icon: "alert-triangle", color: "#EF4444" },
} as const;

export default function NotebooksScreen() {
  const colors = useColors();
  const { notebooks } = useSchool();
  const checked = notebooks.filter(n => n.status === "Checked").length;
  const pending = notebooks.filter(n => n.status === "Pending").length;
  const flagged = notebooks.filter(n => n.status === "Needs Attention").length;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} showsVerticalScrollIndicator={false}>
      <View style={styles.statsRow}>
        {[{ label: "Checked", count: checked, color: "#22C55E" }, { label: "Pending", count: pending, color: "#F59E0B" }, { label: "Flagged", count: flagged, color: "#EF4444" }].map(s => (
          <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statCount, { color: s.color }]}>{s.count}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
          </View>
        ))}
      </View>
      {notebooks.map(nb => {
        const cfg = STATUS[nb.status];
        return (
          <View key={nb.id} style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.iconBox, { backgroundColor: cfg.color + "18" }]}>
              <Feather name={cfg.icon as any} size={20} color={cfg.color} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.subject, { color: colors.foreground }]}>{nb.subject}</Text>
              <Text style={[styles.lastChecked, { color: colors.mutedForeground }]}>
                Last checked: {nb.lastChecked ? new Date(nb.lastChecked).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not yet"}
              </Text>
            </View>
            <View style={[styles.badge, { backgroundColor: cfg.color + "18" }]}>
              <Text style={[styles.badgeText, { color: cfg.color }]}>{nb.status}</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  statCard: { flex: 1, alignItems: "center", padding: 12, borderRadius: 12, borderWidth: 1 },
  statCount: { fontSize: 24, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  row: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8, gap: 12 },
  iconBox: { width: 42, height: 42, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  rowInfo: { flex: 1, gap: 3 },
  subject: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  lastChecked: { fontSize: 12, fontFamily: "Inter_400Regular" },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
});
