import { ScrollView, View, Text, TextInput, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";
import { Notice } from "@/lib/storage";

const CATEGORIES = ["General", "Event", "Holiday", "Exam", "Sports", "Fee", "Other"];

export default function AdminNoticesScreen() {
  const colors = useColors();
  const { notices, setNotices } = useSchool();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);

  const post = () => {
    if (!title || !content) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const n: Notice = { id: Date.now().toString() + Math.random().toString(36).slice(2), title, content, category, date: new Date().toISOString().split("T")[0] };
    setNotices([n, ...notices]);
    setTitle(""); setContent("");
  };

  const del = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNotices(notices.filter(n => n.id !== id));
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>Post New Notice</Text>
        <TextInput style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} value={title} onChangeText={setTitle} placeholder="Notice title" placeholderTextColor={colors.mutedForeground} />
        <TextInput style={[styles.textarea, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} value={content} onChangeText={setContent} placeholder="Notice content..." placeholderTextColor={colors.mutedForeground} multiline numberOfLines={4} textAlignVertical="top" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {CATEGORIES.map(c => (
            <TouchableOpacity key={c} style={[styles.chip, { borderColor: category === c ? colors.primary : colors.border, backgroundColor: category === c ? colors.primary + "18" : "transparent" }]} onPress={() => setCategory(c)}>
              <Text style={[styles.chipText, { color: category === c ? colors.primary : colors.mutedForeground }]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={[styles.postBtn, { backgroundColor: colors.primary, opacity: !title || !content ? 0.5 : 1 }]} onPress={post} disabled={!title || !content} activeOpacity={0.85}>
          <Feather name="send" size={16} color="#fff" />
          <Text style={styles.postBtnText}>Post Notice</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>POSTED NOTICES ({notices.length})</Text>
      {notices.length === 0 ? <Text style={[styles.empty, { color: colors.mutedForeground }]}>No notices posted yet</Text> :
        notices.map(n => (
          <View key={n.id} style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.rowInfo}>
              <View style={styles.rowHeader}>
                <Text style={[styles.rowTitle, { color: colors.foreground }]} numberOfLines={1}>{n.title}</Text>
                <View style={[styles.badge, { backgroundColor: colors.primary + "18" }]}>
                  <Text style={[styles.badgeText, { color: colors.primary }]}>{n.category}</Text>
                </View>
              </View>
              <Text style={[styles.rowContent, { color: colors.mutedForeground }]} numberOfLines={2}>{n.content}</Text>
              <Text style={[styles.rowDate, { color: colors.mutedForeground }]}>{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</Text>
            </View>
            <TouchableOpacity onPress={() => del(n.id)} style={[styles.delBtn, { backgroundColor: colors.destructive + "18" }]}>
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
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: "Inter_400Regular" },
  textarea: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: "Inter_400Regular", minHeight: 100 },
  chipRow: { flexDirection: "row", gap: 8, paddingBottom: 4 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  postBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, padding: 14, borderRadius: 12 },
  postBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1 },
  empty: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", paddingVertical: 20 },
  row: { flexDirection: "row", alignItems: "flex-start", borderRadius: 12, borderWidth: 1, padding: 14, gap: 10 },
  rowInfo: { flex: 1, gap: 5 },
  rowHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  rowTitle: { flex: 1, fontSize: 15, fontFamily: "Inter_600SemiBold" },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  rowContent: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
  rowDate: { fontSize: 11, fontFamily: "Inter_400Regular" },
  delBtn: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
});
