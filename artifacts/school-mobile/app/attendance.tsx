import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const STATUS_COLORS = {
  present: "#22C55E",
  absent: "#EF4444",
  holiday: "#F59E0B",
};

export default function AttendanceScreen() {
  const colors = useColors();
  const { attendance, notices } = useSchool();
  const now = new Date();
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [viewYear, setViewYear] = useState(now.getFullYear());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const present = Object.values(attendance).filter(v => v === "present").length;
  const absent = Object.values(attendance).filter(v => v === "absent").length;
  const total = Object.values(attendance).filter(v => v !== "holiday").length;
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;

  const prevMonth = () => { if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); } else setViewMonth(m => m - 1); };
  const nextMonth = () => { if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); } else setViewMonth(m => m + 1); };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} showsVerticalScrollIndicator={false}>
      <View style={styles.statsRow}>
        {[{ label: "Present", count: present, color: "#22C55E" }, { label: "Absent", count: absent, color: "#EF4444" }, { label: "Attendance", count: `${pct}%`, color: pct >= 75 ? "#22C55E" : "#EF4444" }].map(s => (
          <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statCount, { color: s.color as string }]}>{s.count}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.calendarCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.calHeader}>
          <TouchableOpacity onPress={prevMonth} style={styles.navBtn}><Feather name="chevron-left" size={20} color={colors.foreground} /></TouchableOpacity>
          <Text style={[styles.calMonth, { color: colors.foreground }]}>{MONTHS[viewMonth]} {viewYear}</Text>
          <TouchableOpacity onPress={nextMonth} style={styles.navBtn}><Feather name="chevron-right" size={20} color={colors.foreground} /></TouchableOpacity>
        </View>
        <View style={styles.dayLabels}>
          {DAYS.map(d => <Text key={d} style={[styles.dayLabel, { color: colors.mutedForeground }]}>{d}</Text>)}
        </View>
        <View style={styles.daysGrid}>
          {Array.from({ length: firstDay }).map((_, i) => <View key={`e${i}`} style={styles.dayCell} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const status = attendance[dateStr];
            const bg = status ? STATUS_COLORS[status] : "transparent";
            return (
              <View key={day} style={[styles.dayCell, { backgroundColor: bg + (status ? "30" : ""), borderRadius: 8 }]}>
                <Text style={[styles.dayNum, { color: status ? STATUS_COLORS[status] : colors.mutedForeground, fontFamily: status ? "Inter_600SemiBold" : "Inter_400Regular" }]}>{day}</Text>
              </View>
            );
          })}
        </View>
        <View style={styles.legend}>
          {Object.entries(STATUS_COLORS).map(([key, color]) => (
            <View key={key} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: color }]} />
              <Text style={[styles.legendText, { color: colors.mutedForeground }]}>{key.charAt(0).toUpperCase() + key.slice(1)}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>SCHOOL NOTICES</Text>
      {notices.length === 0 ? (
        <View style={styles.empty}><Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No notices posted yet</Text></View>
      ) : [...notices].sort((a, b) => b.date.localeCompare(a.date)).map(n => (
        <View key={n.id} style={[styles.noticeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.noticeHeader}>
            <Text style={[styles.noticeTitle, { color: colors.foreground }]}>{n.title}</Text>
            <View style={[styles.noticeBadge, { backgroundColor: colors.primary + "18" }]}>
              <Text style={[styles.noticeBadgeText, { color: colors.primary }]}>{n.category}</Text>
            </View>
          </View>
          <Text style={[styles.noticeContent, { color: colors.mutedForeground }]}>{n.content}</Text>
          <Text style={[styles.noticeDate, { color: colors.mutedForeground }]}>{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  statCard: { flex: 1, alignItems: "center", padding: 12, borderRadius: 12, borderWidth: 1 },
  statCount: { fontSize: 20, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  calendarCard: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 20 },
  calHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  navBtn: { padding: 6 },
  calMonth: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  dayLabels: { flexDirection: "row", marginBottom: 8 },
  dayLabel: { flex: 1, textAlign: "center", fontSize: 11, fontFamily: "Inter_500Medium" },
  daysGrid: { flexDirection: "row", flexWrap: "wrap" },
  dayCell: { width: "14.28%", aspectRatio: 1, alignItems: "center", justifyContent: "center" },
  dayNum: { fontSize: 13 },
  legend: { flexDirection: "row", justifyContent: "center", gap: 16, marginTop: 12 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 5 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1, marginBottom: 10 },
  noticeCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 10, gap: 6 },
  noticeHeader: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 8 },
  noticeTitle: { flex: 1, fontSize: 15, fontFamily: "Inter_600SemiBold" },
  noticeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  noticeBadgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  noticeContent: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
  noticeDate: { fontSize: 12, fontFamily: "Inter_400Regular" },
  empty: { alignItems: "center", paddingVertical: 24 },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular" },
});
