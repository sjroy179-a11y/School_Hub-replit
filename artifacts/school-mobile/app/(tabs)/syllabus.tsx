import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

const SUBJECT_COLORS: Record<string, string> = {
  Math: "#3B82F6", Science: "#10B981", English: "#8B5CF6",
  History: "#F59E0B", Computer: "#06B6D4",
};

export default function SyllabusScreen() {
  const colors = useColors();
  const { syllabus, setSyllabus } = useSchool();

  const toggle = (subject: string, idx: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const updated = { ...syllabus };
    updated[subject] = syllabus[subject].map((t, i) => i === idx ? { ...t, done: !t.done } : t);
    setSyllabus(updated);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 67 + 16 }]} showsVerticalScrollIndicator={false}>
      {Object.keys(syllabus).map(subject => {
        const topics = syllabus[subject];
        const done = topics.filter(t => t.done).length;
        const pct = topics.length > 0 ? Math.round((done / topics.length) * 100) : 0;
        const sc = SUBJECT_COLORS[subject] || colors.primary;
        return (
          <View key={subject} style={[styles.subjectCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.subjectHeader}>
              <View style={[styles.subjectDot, { backgroundColor: sc }]} />
              <Text style={[styles.subjectName, { color: colors.foreground }]}>{subject}</Text>
              <Text style={[styles.subjectPct, { color: colors.mutedForeground }]}>{done}/{topics.length} · {pct}%</Text>
            </View>
            <View style={[styles.progressBg, { backgroundColor: colors.muted }]}>
              <View style={[styles.progressFill, { backgroundColor: sc, width: `${pct}%` as any }]} />
            </View>
            <View style={styles.topicGrid}>
              {topics.map((topic, i) => (
                <TouchableOpacity key={i} style={[styles.topicRow, { borderColor: colors.border }]} onPress={() => toggle(subject, i)} activeOpacity={0.7}>
                  <View style={[styles.topicCheck, { borderColor: topic.done ? sc : colors.border, backgroundColor: topic.done ? sc : "transparent" }]}>
                    {topic.done && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text style={[styles.topicText, { color: topic.done ? colors.mutedForeground : colors.foreground, textDecorationLine: topic.done ? "line-through" : "none" }]}>
                    {topic.topic}
                  </Text>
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
  content: { padding: 16, paddingBottom: 100 },
  subjectCard: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 12 },
  subjectHeader: { flexDirection: "row", alignItems: "center", marginBottom: 10, gap: 8 },
  subjectDot: { width: 10, height: 10, borderRadius: 5 },
  subjectName: { flex: 1, fontSize: 16, fontFamily: "Inter_600SemiBold" },
  subjectPct: { fontSize: 13, fontFamily: "Inter_400Regular" },
  progressBg: { height: 6, borderRadius: 3, marginBottom: 14, overflow: "hidden" },
  progressFill: { height: 6, borderRadius: 3 },
  topicGrid: { gap: 4 },
  topicRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 6, borderBottomWidth: 1 },
  topicCheck: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  checkmark: { color: "#fff", fontSize: 12, fontFamily: "Inter_700Bold" },
  topicText: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
});
