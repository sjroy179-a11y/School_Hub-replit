import { View, Text, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useSchool } from "@/context/SchoolContext";

const ADMIN_PASSWORD = "admin123";

export default function AdminLoginScreen() {
  const colors = useColors();
  const router = useRouter();
  const { isAdmin, setIsAdmin } = useSchool();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAdmin) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.loggedInCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.iconWrap, { backgroundColor: colors.success + "18" }]}>
            <Feather name="shield" size={32} color={colors.success} />
          </View>
          <Text style={[styles.loggedTitle, { color: colors.foreground }]}>You're logged in as Staff</Text>
          <Text style={[styles.loggedSub, { color: colors.mutedForeground }]}>Access the admin tools below</Text>
          <View style={styles.adminLinks}>
            {[{ label: "Manage Homework", route: "/admin/homework", icon: "book-open" }, { label: "Manage Fees", route: "/admin/fees", icon: "credit-card" }, { label: "Notebook Status", route: "/admin/notebooks", icon: "book" }, { label: "Post Notices", route: "/admin/notices", icon: "bell" }].map(item => (
              <TouchableOpacity key={item.route} style={[styles.adminLink, { backgroundColor: colors.muted, borderColor: colors.border }]} onPress={() => router.push(item.route as any)} activeOpacity={0.7}>
                <Feather name={item.icon as any} size={18} color={colors.primary} />
                <Text style={[styles.adminLinkText, { color: colors.foreground }]}>{item.label}</Text>
                <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={[styles.logoutBtn, { borderColor: colors.destructive }]} onPress={() => { setIsAdmin(false); setPassword(""); }}>
            <Feather name="log-out" size={16} color={colors.destructive} />
            <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setIsAdmin(true);
        setError("");
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setError("Incorrect password. Default is admin123");
      }
      setLoading(false);
    }, 400);
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={[styles.loginCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.iconWrap, { backgroundColor: colors.primary + "18" }]}>
          <Feather name="shield" size={32} color={colors.primary} />
        </View>
        <Text style={[styles.loginTitle, { color: colors.foreground }]}>Staff Login</Text>
        <Text style={[styles.loginSub, { color: colors.mutedForeground }]}>Enter the staff password to manage school data</Text>

        <View style={[styles.inputWrap, { borderColor: error ? colors.destructive : colors.border, backgroundColor: colors.background }]}>
          <Feather name="lock" size={18} color={colors.mutedForeground} style={styles.inputIcon} />
          <TextInput
            style={[styles.input, { color: colors.foreground }]}
            value={password}
            onChangeText={t => { setPassword(t); setError(""); }}
            secureTextEntry={!show}
            placeholder="Staff password"
            placeholderTextColor={colors.mutedForeground}
            onSubmitEditing={handleLogin}
          />
          <TouchableOpacity onPress={() => setShow(s => !s)} style={styles.eyeBtn}>
            <Feather name={show ? "eye-off" : "eye"} size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        {error ? <Text style={[styles.error, { color: colors.destructive }]}>{error}</Text> : null}

        <TouchableOpacity style={[styles.loginBtn, { backgroundColor: colors.primary, opacity: !password || loading ? 0.6 : 1 }]} onPress={handleLogin} disabled={!password || loading} activeOpacity={0.85}>
          <Text style={styles.loginBtnText}>{loading ? "Signing in..." : "Sign In"}</Text>
        </TouchableOpacity>
        <Text style={[styles.hint, { color: colors.mutedForeground }]}>Default password: admin123</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  loginCard: { borderRadius: 20, borderWidth: 1, padding: 24, alignItems: "center", gap: 14 },
  iconWrap: { width: 70, height: 70, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  loginTitle: { fontSize: 22, fontFamily: "Inter_700Bold" },
  loginSub: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
  inputWrap: { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderRadius: 12, width: "100%", paddingHorizontal: 14 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular", paddingVertical: 14 },
  eyeBtn: { padding: 4 },
  error: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  loginBtn: { width: "100%", padding: 16, borderRadius: 12, alignItems: "center" },
  loginBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
  hint: { fontSize: 12, fontFamily: "Inter_400Regular" },
  loggedInCard: { borderRadius: 20, borderWidth: 1, padding: 24, alignItems: "center", gap: 14 },
  loggedTitle: { fontSize: 20, fontFamily: "Inter_700Bold" },
  loggedSub: { fontSize: 14, fontFamily: "Inter_400Regular" },
  adminLinks: { width: "100%", gap: 8 },
  adminLink: { flexDirection: "row", alignItems: "center", padding: 14, borderRadius: 12, borderWidth: 1, gap: 12 },
  adminLinkText: { flex: 1, fontSize: 15, fontFamily: "Inter_500Medium" },
  logoutBtn: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, borderWidth: 1, marginTop: 4 },
  logoutText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
