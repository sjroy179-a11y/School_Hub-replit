import { ScrollView, View, Text, TextInput, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";
import { FeeTransaction } from "@/lib/storage";

export default function AdminFeesScreen() {
  const colors = useColors();
  const { fees, setFees } = useSchool();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const paid = fees.transactions.filter(t => t.status === "paid").reduce((s, t) => s + t.amount, 0);

  const markPaid = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setFees({ ...fees, transactions: fees.transactions.map(t => t.id === id ? { ...t, status: "paid" } : t) });
  };

  const addRecord = () => {
    if (!description || !amount) return;
    const num = parseFloat(amount);
    if (isNaN(num)) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const tx: FeeTransaction = { id: Date.now().toString() + Math.random().toString(36).slice(2), date: new Date().toISOString().split("T")[0], description, amount: num, status: "pending" };
    setFees({ ...fees, total: fees.total + num, transactions: [...fees.transactions, tx] });
    setDescription(""); setAmount("");
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.summaryRow}>
        {[{ label: "Total", val: fees.total, color: colors.primary }, { label: "Collected", val: paid, color: colors.success }, { label: "Outstanding", val: fees.total - paid, color: colors.destructive }].map(s => (
          <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statAmt, { color: s.color }]}>₹{s.val.toLocaleString("en-IN")}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>Add Fee Record</Text>
        <TextInput style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} value={description} onChangeText={setDescription} placeholder="Description (e.g. Term 3 Fees)" placeholderTextColor={colors.mutedForeground} />
        <TextInput style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} value={amount} onChangeText={setAmount} placeholder="Amount in ₹" placeholderTextColor={colors.mutedForeground} keyboardType="numeric" />
        <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.primary, opacity: !description || !amount ? 0.5 : 1 }]} onPress={addRecord} disabled={!description || !amount} activeOpacity={0.85}>
          <Feather name="plus" size={18} color="#fff" />
          <Text style={styles.addBtnText}>Add Record</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>ALL TRANSACTIONS</Text>
      {[...fees.transactions].sort((a, b) => b.date.localeCompare(a.date)).map(t => (
        <View key={t.id} style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.rowIcon, { backgroundColor: t.status === "paid" ? colors.success + "18" : colors.warning + "18" }]}>
            <Feather name={t.status === "paid" ? "check-circle" : "clock"} size={18} color={t.status === "paid" ? colors.success : colors.warning} />
          </View>
          <View style={styles.rowInfo}>
            <Text style={[styles.rowDesc, { color: colors.foreground }]}>{t.description}</Text>
            <Text style={[styles.rowDate, { color: colors.mutedForeground }]}>₹{t.amount.toLocaleString("en-IN")} · {new Date(t.date).toLocaleDateString("en-IN")}</Text>
          </View>
          {t.status === "pending" ? (
            <TouchableOpacity style={[styles.payBtn, { backgroundColor: colors.success }]} onPress={() => markPaid(t.id)} activeOpacity={0.85}>
              <Text style={styles.payBtnText}>Mark Paid</Text>
            </TouchableOpacity>
          ) : (
            <View style={[styles.paidTag, { backgroundColor: colors.success + "18" }]}>
              <Text style={[styles.paidTagText, { color: colors.success }]}>Paid</Text>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40, gap: 14 },
  summaryRow: { flexDirection: "row", gap: 8 },
  statCard: { flex: 1, alignItems: "center", padding: 12, borderRadius: 12, borderWidth: 1 },
  statAmt: { fontSize: 14, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  formCard: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 12 },
  cardTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: "Inter_400Regular" },
  addBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, padding: 14, borderRadius: 12 },
  addBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1 },
  row: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, padding: 14, gap: 12 },
  rowIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  rowInfo: { flex: 1 },
  rowDesc: { fontSize: 14, fontFamily: "Inter_500Medium" },
  rowDate: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  payBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  payBtnText: { color: "#fff", fontSize: 12, fontFamily: "Inter_600SemiBold" },
  paidTag: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  paidTagText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
});
