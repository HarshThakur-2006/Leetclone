import { performOAuth } from "@/lib/oauth";
import { colors } from "@/theme/colors";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ms, s, vs } from "react-native-size-matters";

const features = [
  {
    icon: "flash-outline",
    title: "Daily practice",
    subtitle: "Quick problems that fit your day",
    color: colors.accentGreen,
    background: colors.featureGreen,
  },
  {
    icon: "location-outline",
    title: "Track progress",
    subtitle: "Streaks, topics, and solved history",
    color: colors.accentOrange,
    background: colors.featureOrange,
  },
  {
    icon: "shield-checkmark-outline",
    title: "Private & secure",
    subtitle: "Supabase Auth · secure sessions",
    color: colors.accentBlue,
    background: colors.featureBlue,
  },
] as const;

export default function SignInScreen() {
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleLogin = async (provider: "google" | "github") => {
    console.log(`Login with ${provider}`);
    try {
      setIsAuthenticating(true);
      await performOAuth(provider);
    } catch (e: any) {
      Alert.alert("Login failed", e.message);
    } finally {
      setIsAuthenticating(false);
    }
  };

  if (isAuthenticating) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Completing authentication...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logo}>
            <Ionicons name="leaf" size={ms(27)} color={colors.primaryDark} />
          </View>

          <Text style={styles.version}>v1.0</Text>
        </View>

        {/* Intro */}
        <View style={styles.intro}>
          <View style={styles.tag}>
            <View style={styles.tagDot} />
            <Text style={styles.tagText}>Solve smarter</Text>
          </View>

          <Text style={styles.heading}>
            Welcome to{"\n"}
            <Text style={styles.brand}>MobLeet.</Text>
          </Text>

          <Text style={styles.description}>
            Practice anywhere - track your{" "}
            <Text style={styles.highlight}>streak</Text>, revisit solutions, and
            stay consistent.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {features.map((item) => (
            <View style={styles.featureCard} key={item.title}>
              <View
                style={[
                  styles.featureIcon,
                  { backgroundColor: item.background },
                ]}
              >
                <Ionicons name={item.icon} size={ms(23)} color={item.color} />
              </View>

              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{item.title}</Text>
                <Text style={styles.featureSubtitle}>{item.subtitle}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Authentication */}
        <View style={styles.authButtons}>
          <Pressable
            style={({ pressed }) => [
              styles.githubButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => handleLogin("github")}
          >
            <Ionicons name="logo-github" size={ms(20)} color="#08090A" />

            <Text style={styles.githubText}>Continue with GitHub</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.googleButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => handleLogin("google")}
          >
            <Ionicons name="logo-google" size={ms(20)} color="#FFFFFF" />

            <Text style={styles.googleText}>Continue with Google</Text>
          </Pressable>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          By continuing you agree to MobLeet's{" "}
          <Text style={styles.footerLink}>Terms</Text> and{" "}
          <Text style={styles.footerLink}>Privacy Policy</Text>.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: vs(12),
  },

  loadingText: {
    color: colors.textSecondary,
    fontSize: ms(12),
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: s(22),
    paddingTop: vs(12),
    paddingBottom: vs(20),
  },
  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  logo: {
    width: s(40),
    height: vs(40),
    borderRadius: ms(13),
    backgroundColor: "#252820",
    borderWidth: s(1),
    borderColor: "#45483B",
    alignItems: "center",
    justifyContent: "center",
  },
  version: {
    color: colors.textMuted,
    fontSize: ms(11),
    letterSpacing: ms(1),
    marginTop: vs(4),
  },
  // Intro
  intro: {
    marginTop: vs(32),
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#25291C",
    borderWidth: s(1),
    borderColor: "#454930",
    borderRadius: ms(30),
    paddingHorizontal: s(11),
    paddingVertical: vs(4.5),
    gap: s(6),
    marginBottom: vs(14),
  },
  tagDot: {
    width: s(5),
    height: vs(5),
    borderRadius: ms(3),
    backgroundColor: colors.primary,
  },
  tagText: {
    color: "#DDF4A3",
    fontSize: ms(11.5),
    fontWeight: "600",
  },
  heading: {
    color: colors.text,
    fontSize: ms(33),
    fontWeight: "800",
    lineHeight: vs(35.5),
    letterSpacing: ms(-0.8),
  },
  brand: {
    color: colors.primary,
  },
  description: {
    color: colors.textSecondary,
    fontSize: ms(13.5),
    lineHeight: vs(20.5),
    marginTop: vs(10.5),
  },
  // Features
  highlight: {
    color: colors.accent,
  },
  features: {
    marginTop: vs(27),
    gap: vs(9),
  },
  featureCard: {
    minHeight: vs(59.5),
    backgroundColor: colors.surface,
    borderRadius: ms(15),
    borderWidth: ms(1),
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(12),
    paddingVertical: vs(9),
    gap: s(11.5),
  },
  featureIcon: {
    width: s(36.5),
    height: vs(35),
    borderRadius: ms(12),
    alignItems: "center",
    justifyContent: "center",
  },
  featureText: {
    flex: 1,
    gap: vs(2.5),
  },
  featureTitle: {
    color: "#F5F4F5",
    fontSize: ms(12.5),
    fontWeight: "700",
  },
  featureSubtitle: {
    color: "#96939B",
    fontSize: ms(10.6),
  },
  // Authentication
  authButtons: {
    marginTop: vs(26),
    gap: vs(10),
  },
  githubButton: {
    height: vs(44.5),
    borderRadius: ms(14),
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(9),
  },
  githubText: {
    color: "#10120C",
    fontSize: ms(13.6),
    fontWeight: "700",
  },
  googleButton: {
    height: vs(44.5),
    borderRadius: ms(14),
    backgroundColor: "#19191C",
    borderWidth: 1,
    borderColor: colors.borderStrong,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(9.5),
  },
  buttonPressed: {
    opacity: 0.75,
  },
  googleText: {
    color: "#FFFFFF",
    fontSize: ms(13.6),
    fontWeight: "600",
  },
  footer: {
    color: "#96929A",
    fontSize: ms(9.7),
    lineHeight: vs(16),
    textAlign: "center",
    marginTop: vs(20.5),
    paddingHorizontal: s(8),
  },
  footerLink: {
    color: colors.accent,
    textDecorationLine: "underline",
  },
});
