import { ScrollView, View, Text, TextInput, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";
import { Homework } from "@/lib/storage";

const SUBJECTS = ["Math", "Science", "English", "History", "Computer", "Hindi", "Other"];

export default function AdminHomeworkScreen() {
  const colors = useColors();
  const { homework, setHomework } = useSchool();
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const add = () => {
    if (!description || !dueDate) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const hw: Homework = { id: Date.now().toString() + Math.random().toString(36).slice(2), subject, description, dueDate, postedDate: new Date().toISOString().split("T")[0] };
    setHomework([...homework, hw]);
    setDescription(""); setDueDate("");
  };

  const del = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setHomework(homework.filter(h => h.id !== id));
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>Add Homework</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {SUBJECTS.map(s => (
            <TouchableOpacity key={s} style={[styles.chip, { borderColor: subject === s ? colors.primary : colors.border, backgroundColor: subject === s ? colors.primary + "18" : "transparent" }]} onPress={() => setSubject(s)}>
              <Text style={[styles.chipText, { color: subject === s ? colors.primary : colors.mutedForeground }]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TextInput style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} value={description} onChangeText={setDescription} placeholder="Description (e.g. Complete Exercise 4.2)" placeholderTextColor={colors.mutedForeground} />
        <TextInput style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} value={dueDate} onChangeText={setDueDate} placeholder="Due Date (YYYY-MM-DD)" placeholderTextColor={colors.mutedForeground} />
        <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.primary, opacity: !description || !dueDate ? 0.5 : 1 }]} onPress={add} disabled={!description || !dueDate} activeOpacity={0.85}>
          <Feather name="plus" size={18} color="#fff" />
          <Text style={styles.addBtnText}>Add Homework</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>ALL HOMEWORK ({homework.length})</Text>
      {homework.length === 0 ? <Text style={[styles.empty, { color: colors.mutedForeground }]}>No homework added yet</Text> :
        [...homework].sort((a, b) => b.postedDate.localeCompare(a.postedDate)).map(hw => (
          <View key={hw.id} style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.rowInfo}>
              <View style={styles.rowHeader}>
                <View style={[styles.badge, { backgroundColor: colors.primary + "18" }]}>
                  <Text style={[styles.badgeText, { color: colors.primary }]}>{hw.subject}</Text>
                </View>
                <Text style={[styles.dueText, { color: colors.mutedForeground }]}>Due: {new Date(hw.dueDate).toLocaleDateString("en-IN")}</Text>
              </View>
              <Text style={[styles.desc, { color: colors.foreground }]} numberOfLines={2}>{hw.description}</Text>
            </View>
            <TouchableOpacity onPress={() => del(hw.id)} style={[styles.delBtn, { backgroundColor: colors.destructive + "18" }]}>
              <Feather name="trash-2" size={16} color={colors.destructive} />
            </TouchableOpacity>
          </View>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40, gap: 14 },
  formCard: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 12 },
  cardTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  chipRow: { flexDirection: "row", gap: 8, paddingBottom: 4 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: "Inter_400Regular" },
  addBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, padding: 14, borderRadius: 12 },
  addBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1 },
  empty: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", paddingVertical: 20 },
  row: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, padding: 14, gap: 10 },
  rowInfo: { flex: 1, gap: 6 },
  rowHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  dueText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  desc: { fontSize: 14, fontFamily: "Inter_400Regular" },
  delBtn: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
});
