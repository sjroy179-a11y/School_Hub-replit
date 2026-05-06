import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";
import { Notebook } from "@/lib/storage";

const STATUSES: Notebook["status"][] = ["Checked", "Pending", "Needs Attention"];
const STATUS_ICONS = { Checked: "check-circle", Pending: "clock", "Needs Attention": "alert-triangle" } as const;
const STATUS_COLORS = { Checked: "#22C55E", Pending: "#F59E0B", "Needs Attention": "#EF4444" };

export default function AdminNotebooksScreen() {
  const colors = useColors();
  const { notebooks, setNotebooks } = useSchool();

  const update = (id: string, status: Notebook["status"]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setNotebooks(notebooks.map(n => n.id === id ? { ...n, status, lastChecked: new Date().toISOString().split("T")[0] } : n));
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} showsVerticalScrollIndicator={false}>
      {notebooks.map(nb => {
        const sc = STATUS_COLORS[nb.status];
        return (
          <View key={nb.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: sc + "18" }]}>
                <Feather name={STATUS_ICONS[nb.status]} size={20} color={sc} />
              </View>
              <View style={styles.subjectInfo}>
                <Text style={[styles.subject, { color: colors.foreground }]}>{nb.subject}</Text>
                <Text style={[styles.lastChecked, { color: colors.mutedForeground }]}>
                  Checked: {nb.lastChecked ? new Date(nb.lastChecked).toLocaleDateString("en-IN") : "Not yet"}
                </Text>
              </View>
            </View>
            <View style={styles.statusBtns}>
              {STATUSES.map(s => (
                <TouchableOpacity key={s} style={[styles.statusBtn, { borderColor: nb.status === s ? STATUS_COLORS[s] : colors.border, backgroundColor: nb.status === s ? STATUS_COLORS[s] + "18" : "transparent" }]} onPress={() => update(nb.id, s)} activeOpacity={0.7}>
                  <Text style={[styles.statusBtnText, { color: nb.status === s ? STATUS_COLORS[s] : colors.mutedForeground }]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40, gap: 10 },
  card: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 14 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  subjectInfo: { flex: 1 },
  subject: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  lastChecked: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  statusBtns: { flexDirection: "row", gap: 8 },
  statusBtn: { flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 8, borderWidth: 1.5 },
  statusBtnText: { fontSize: 11, fontFamily: "Inter_600SemiBold", textAlign: "center" },
});
