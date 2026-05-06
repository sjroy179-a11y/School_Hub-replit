import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

function StatCard({ label, value, sub, icon, color, onPress }: {
  label: string; value: string; sub?: string; icon: string; color: string; onPress: () => void;
}) {
  const colors = useColors();
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]} onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.cardIcon, { backgroundColor: color + "18" }]}>
        <Feather name={icon as any} size={18} color={color} />
      </View>
      <Text style={[styles.cardValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.cardLabel, { color: colors.mutedForeground }]}>{label}</Text>
      {sub ? <Text style={[styles.cardSub, { color: colors.mutedForeground }]}>{sub}</Text> : null}
    </TouchableOpacity>
  );
}

export default function DashboardScreen() {
  const colors = useColors();
  const router = useRouter();
  const { homework, fees, notices, attendance, notebooks, syllabus, profile } = useSchool();

  const today = new Date().toISOString().split("T")[0];
  const pendingHw = homework.filter(h => !h.done && h.dueDate >= today).length;
  const paid = fees.transactions.filter(t => t.status === "paid").reduce((s, t) => s + t.amount, 0);
  const pending = fees.total - paid;
  const presentDays = Object.values(attendance).filter(v => v === "present").length;
  const totalDays = Object.values(attendance).filter(v => v !== "holiday").length;
  const pct = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
  const subjects = Object.keys(syllabus);
  const doneTopics = subjects.reduce((s, sub) => s + syllabus[sub].filter(t => t.done).length, 0);
  const totalTopics = subjects.reduce((s, sub) => s + syllabus[sub].length, 0);
  const syllPct = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;
  const flagged = notebooks.filter(n => n.status === "Needs Attention").length;
  const latestNotice = [...notices].sort((a, b) => b.date.localeCompare(a.date))[0];
  const firstName = profile.name ? profile.name.split(" ")[0] : null;
  const dateStr = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 67 + 16 }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: colors.foreground }]}>
          Welcome back{firstName ? `, ${firstName}` : ""}
        </Text>
        <Text style={[styles.dateText, { color: colors.mutedForeground }]}>{dateStr}</Text>
        {(profile.className || profile.section) ? (
          <View style={[styles.badge, { backgroundColor: colors.primary + "18" }]}>
            <Text style={[styles.badgeText, { color: colors.primary }]}>
              {[profile.className, profile.section && `Sec ${profile.section}`].filter(Boolean).join(" · ")}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.grid}>
        <StatCard label="Homework Due" value={String(pendingHw)} sub="assignments" icon="book-open" color={colors.primary} onPress={() => router.push("/(tabs)/diary")} />
        <StatCard label="Fee Status" value={pending === 0 ? "All Paid" : "Partial"} sub={pending > 0 ? `₹${pending.toLocaleString("en-IN")} due` : undefined} icon="credit-card" color={pending > 0 ? colors.destructive : colors.success} onPress={() => router.push("/(tabs)/fees")} />
        <StatCard label="Attendance" value={`${pct}%`} sub={`${presentDays}/${totalDays} days`} icon="calendar" color={colors.success} onPress={() => router.push("/attendance")} />
        <StatCard label="Syllabus" value={`${syllPct}%`} sub="completed" icon="trending-up" color={colors.primary} onPress={() => router.push("/(tabs)/syllabus")} />
        <StatCard label="Notebooks" value={String(flagged)} sub="need attention" icon="alert-triangle" color={flagged > 0 ? colors.warning : colors.success} onPress={() => router.push("/notebooks")} />
        {latestNotice ? (
          <StatCard label="Latest Notice" value={latestNotice.category} sub={latestNotice.title} icon="bell" color={colors.primary} onPress={() => router.push("/attendance")} />
        ) : (
          <StatCard label="Notices" value="0" sub="posted" icon="bell" color={colors.mutedForeground} onPress={() => router.push("/attendance")} />
        )}
      </View>

      {notices.length > 0 && (
        <View style={[styles.noticesSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Recent Notices</Text>
          {[...notices].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(n => (
            <View key={n.id} style={[styles.noticeItem, { borderTopColor: colors.border }]}>
              <View style={[styles.noticeBadge, { backgroundColor: colors.primary + "18" }]}>
                <Text style={[styles.noticeBadgeText, { color: colors.primary }]}>{n.category}</Text>
              </View>
              <Text style={[styles.noticeTitle, { color: colors.foreground }]}>{n.title}</Text>
              <Text style={[styles.noticeContent, { color: colors.mutedForeground }]} numberOfLines={2}>{n.content}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  header: { marginBottom: 20 },
  greeting: { fontSize: 26, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  dateText: { fontSize: 14, fontFamily: "Inter_400Regular", marginTop: 4 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginTop: 8 },
  badgeText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
  card: { width: "47.5%", borderRadius: 12, borderWidth: 1, padding: 14, gap: 6 },
  cardIcon: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  cardValue: { fontSize: 22, fontFamily: "Inter_700Bold", letterSpacing: -0.5, marginTop: 4 },
  cardLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  cardSub: { fontSize: 11, fontFamily: "Inter_400Regular" },
  noticesSection: { borderRadius: 12, borderWidth: 1, overflow: "hidden" },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", padding: 14 },
  noticeItem: { padding: 14, borderTopWidth: 1, gap: 4 },
  noticeBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  noticeBadgeText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
  noticeTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  noticeContent: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
});
