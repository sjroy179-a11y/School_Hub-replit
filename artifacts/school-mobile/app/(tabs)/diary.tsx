import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

const SUBJECT_COLORS: Record<string, string> = {
  Math: "#3B82F6", Science: "#10B981", English: "#8B5CF6",
  History: "#F59E0B", Computer: "#06B6D4",
};

export default function DiaryScreen() {
  const colors = useColors();
  const { homework, setHomework } = useSchool();
  const today = new Date().toISOString().split("T")[0];

  const toggle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setHomework(homework.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  const sorted = [...homework].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const pending = sorted.filter(h => !h.done);
  const done = sorted.filter(h => h.done);

  const getStatusColor = (dueDate: string, isDone?: boolean) => {
    if (isDone) return colors.success;
    if (dueDate < today) return colors.destructive;
    if (dueDate === today) return colors.warning;
    return colors.primary;
  };

  const getStatusLabel = (dueDate: string, isDone?: boolean) => {
    if (isDone) return "Done";
    if (dueDate < today) return "Overdue";
    if (dueDate === today) return "Due Today";
    return "Upcoming";
  };

  const renderItem = (hw: typeof homework[0]) => {
    const sc = SUBJECT_COLORS[hw.subject] || colors.primary;
    const statusColor = getStatusColor(hw.dueDate, hw.done);
    return (
      <TouchableOpacity key={hw.id} style={[styles.item, { backgroundColor: colors.card, borderColor: colors.border, opacity: hw.done ? 0.65 : 1 }]} onPress={() => toggle(hw.id)} activeOpacity={0.8}>
        <View style={[styles.subjectBar, { backgroundColor: sc }]} />
        <View style={styles.itemContent}>
          <View style={styles.itemHeader}>
            <Text style={[styles.subject, { color: sc }]}>{hw.subject}</Text>
            <View style={[styles.statusPill, { backgroundColor: statusColor + "18" }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>{getStatusLabel(hw.dueDate, hw.done)}</Text>
            </View>
          </View>
          <Text style={[styles.description, { color: colors.foreground, textDecorationLine: hw.done ? "line-through" : "none" }]}>{hw.description}</Text>
          <View style={styles.dueRow}>
            <Feather name="clock" size={12} color={colors.mutedForeground} />
            <Text style={[styles.dueText, { color: colors.mutedForeground }]}>
              Due: {new Date(hw.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </Text>
          </View>
        </View>
        <View style={[styles.checkbox, { borderColor: hw.done ? colors.success : colors.border, backgroundColor: hw.done ? colors.success : "transparent" }]}>
          {hw.done && <Feather name="check" size={14} color="#fff" />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 67 + 16 }]} showsVerticalScrollIndicator={false}>
      {pending.length === 0 && done.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="book-open" size={40} color={colors.mutedForeground} />
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No homework assigned</Text>
        </View>
      ) : (
        <>
          {pending.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>PENDING ({pending.length})</Text>
              {pending.map(renderItem)}
            </>
          )}
          {done.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground, marginTop: 16 }]}>DONE ({done.length})</Text>
              {done.map(renderItem)}
            </>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1, marginBottom: 8 },
  item: { flexDirection: "row", borderRadius: 12, borderWidth: 1, marginBottom: 10, overflow: "hidden", alignItems: "center" },
  subjectBar: { width: 4, alignSelf: "stretch" },
  itemContent: { flex: 1, padding: 14, gap: 6 },
  itemHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  subject: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  statusPill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  statusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  description: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  dueRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  dueText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, marginRight: 14, alignItems: "center", justifyContent: "center" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 12 },
  emptyText: { fontSize: 15, fontFamily: "Inter_400Regular" },
});
