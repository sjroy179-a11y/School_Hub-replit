import { ScrollView, View, Text, StyleSheet, TextInput, TouchableOpacity, Platform } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

const CLASSES = ["Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12"];
const SECTIONS = ["A","B","C","D","E"];

export default function ProfileScreen() {
  const colors = useColors();
  const { profile, setProfile } = useSchool();
  const [name, setName] = useState(profile.name);
  const [className, setClassName] = useState(profile.className);
  const [section, setSection] = useState(profile.section);
  const [rollNumber, setRollNumber] = useState(profile.rollNumber);
  const [saved, setSaved] = useState(false);

  const initials = name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);

  const handleSave = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setProfile({ name, className, section, rollNumber });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, Platform.OS === "web" && { paddingTop: 16 }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.avatarSection}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          {initials ? <Text style={styles.avatarText}>{initials}</Text> : <Feather name="user" size={32} color="#fff" />}
        </View>
        <Text style={[styles.avatarHint, { color: colors.mutedForeground }]}>Your initials appear as the avatar</Text>
      </View>

      <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>Personal Details</Text>

        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>Full Name</Text>
          <TextInput
            style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Arjun Sharma"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>Roll Number</Text>
          <TextInput
            style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]}
            value={rollNumber}
            onChangeText={setRollNumber}
            placeholder="e.g. 24"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="number-pad"
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>Class</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
            {CLASSES.map(c => (
              <TouchableOpacity key={c} style={[styles.chip, { borderColor: className === c ? colors.primary : colors.border, backgroundColor: className === c ? colors.primary + "18" : "transparent" }]} onPress={() => setClassName(c)} activeOpacity={0.7}>
                <Text style={[styles.chipText, { color: className === c ? colors.primary : colors.mutedForeground }]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>Section</Text>
          <View style={styles.chipRow}>
            {SECTIONS.map(s => (
              <TouchableOpacity key={s} style={[styles.chip, { borderColor: section === s ? colors.primary : colors.border, backgroundColor: section === s ? colors.primary + "18" : "transparent" }]} onPress={() => setSection(s)} activeOpacity={0.7}>
                <Text style={[styles.chipText, { color: section === s ? colors.primary : colors.mutedForeground }]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <TouchableOpacity style={[styles.saveBtn, { backgroundColor: colors.primary }]} onPress={handleSave} activeOpacity={0.85}>
        <Feather name="check" size={18} color="#fff" />
        <Text style={styles.saveBtnText}>Save Profile</Text>
      </TouchableOpacity>

      {saved && (
        <View style={[styles.successBanner, { backgroundColor: colors.success + "18", borderColor: colors.success }]}>
          <Feather name="check-circle" size={16} color={colors.success} />
          <Text style={[styles.successText, { color: colors.success }]}>Profile saved successfully</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40, gap: 16 },
  avatarSection: { alignItems: "center", paddingVertical: 20, gap: 10 },
  avatar: { width: 80, height: 80, borderRadius: 40, alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#fff", fontSize: 28, fontFamily: "Inter_700Bold" },
  avatarHint: { fontSize: 13, fontFamily: "Inter_400Regular" },
  formCard: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 16 },
  cardTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  field: { gap: 8 },
  label: { fontSize: 12, fontFamily: "Inter_500Medium", letterSpacing: 0.5 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: "Inter_400Regular" },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  saveBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", padding: 16, borderRadius: 14, gap: 8 },
  saveBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
  successBanner: { flexDirection: "row", alignItems: "center", padding: 14, borderRadius: 12, borderWidth: 1, gap: 8 },
  successText: { fontSize: 14, fontFamily: "Inter_500Medium" },
});
