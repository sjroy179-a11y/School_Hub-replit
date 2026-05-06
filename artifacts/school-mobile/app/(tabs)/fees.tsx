import { ScrollView, View, Text, StyleSheet, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

export default function FeesScreen() {
  const colors = useColors();
  const { fees } = useSchool();
  const paid = fees.transactions.filter(t => t.status === "paid").reduce((s, t) => s + t.amount, 0);
  const pending = fees.total - paid;
  const pct = fees.total > 0 ? Math.round((paid / fees.total) * 100) : 0;
  const sorted = [...fees.transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 67 + 16 }]} showsVerticalScrollIndicator={false}>
      <View style={[styles.summaryCard, { backgroundColor: colors.primary }]}>
        <Text style={styles.totalLabel}>Total Fees</Text>
        <Text style={styles.totalAmount}>₹{fees.total.toLocaleString("en-IN")}</Text>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${pct}%` as any }]} />
        </View>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Feather name="check-circle" size={16} color="rgba(255,255,255,0.8)" />
            <Text style={styles.summaryLabel}>Paid</Text>
            <Text style={styles.summaryValue}>₹{paid.toLocaleString("en-IN")}</Text>
          </View>
          <View style={[styles.divider]} />
          <View style={styles.summaryItem}>
            <Feather name="clock" size={16} color="rgba(255,255,255,0.8)" />
            <Text style={styles.summaryLabel}>Pending</Text>
            <Text style={styles.summaryValue}>₹{pending.toLocaleString("en-IN")}</Text>
          </View>
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>TRANSACTIONS</Text>
      {sorted.map(t => (
        <View key={t.id} style={[styles.txRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.txIcon, { backgroundColor: t.status === "paid" ? colors.success + "18" : colors.destructive + "18" }]}>
            <Feather name={t.status === "paid" ? "check-circle" : "clock"} size={18} color={t.status === "paid" ? colors.success : colors.destructive} />
          </View>
          <View style={styles.txInfo}>
            <Text style={[styles.txDesc, { color: colors.foreground }]}>{t.description}</Text>
            <Text style={[styles.txDate, { color: colors.mutedForeground }]}>{new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</Text>
          </View>
          <View style={styles.txRight}>
            <Text style={[styles.txAmount, { color: colors.foreground }]}>₹{t.amount.toLocaleString("en-IN")}</Text>
            <View style={[styles.txBadge, { backgroundColor: t.status === "paid" ? colors.success + "18" : colors.destructive + "18" }]}>
              <Text style={[styles.txBadgeText, { color: t.status === "paid" ? colors.success : colors.destructive }]}>
                {t.status === "paid" ? "Paid" : "Due"}
              </Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  summaryCard: { borderRadius: 16, padding: 20, marginBottom: 20 },
  totalLabel: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_400Regular" },
  totalAmount: { color: "#fff", fontSize: 32, fontFamily: "Inter_700Bold", letterSpacing: -1, marginVertical: 6 },
  progressBg: { height: 6, backgroundColor: "rgba(255,255,255,0.3)", borderRadius: 3, marginBottom: 16, overflow: "hidden" },
  progressFill: { height: 6, backgroundColor: "#fff", borderRadius: 3 },
  summaryRow: { flexDirection: "row", alignItems: "center" },
  summaryItem: { flex: 1, alignItems: "center", gap: 4 },
  divider: { width: 1, height: 40, backgroundColor: "rgba(255,255,255,0.3)" },
  summaryLabel: { color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "Inter_400Regular" },
  summaryValue: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1, marginBottom: 10 },
  txRow: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8, gap: 12 },
  txIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  txInfo: { flex: 1, gap: 3 },
  txDesc: { fontSize: 14, fontFamily: "Inter_500Medium" },
  txDate: { fontSize: 12, fontFamily: "Inter_400Regular" },
  txRight: { alignItems: "flex-end", gap: 4 },
  txAmount: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  txBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  txBadgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
});
