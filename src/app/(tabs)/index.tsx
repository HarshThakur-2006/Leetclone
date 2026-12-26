import { useSession } from "@/hooks/use-session";
import { colors } from "@/theme/colors";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ms, s, vs } from "react-native-size-matters";

const actions = [
  {
    icon: "book",
    title: "Browse problems",
    subtitle: "Pick from the problem set",
    color: colors.peach,
    background: colors.featureOrange,
  },
  {
    icon: "navigate",
    title: "Daily challenge",
    subtitle: "Start with the first challenge",
    color: colors.primary,
    background: colors.featureGreen,
  },
  {
    icon: "bookmark",
    title: "Saved problems",
    subtitle: "Bookmarks are coming soon",
    color: colors.accentBlue,
    background: colors.featureBlue,
  },
] as const;

function StatCard({
  value,
  label,
  dot,
}: {
  value: string;
  label: string;
  dot: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.dot, { backgroundColor: dot }]} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const { session } = useSession();
  const username =
    session?.user.user_metadata?.full_name ||
    session?.user.user_metadata?.user_name ||
    "Guest";

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brandContainer}>
            <View style={styles.logo}>
              <Ionicons name="leaf" size={ms(25)} color={colors.primaryDark} />
            </View>

            <Text style={styles.brandName}>MobLeet</Text>
          </View>
        </View>

        {/* Welcome */}
        <View style={styles.welcome}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={ms(29)} color="#D0D0D0" />
          </View>

          <View>
            <Text style={styles.welcomeLabel}>Welcome back</Text>
            <Text style={styles.username}>{username}</Text>
          </View>
        </View>

        {/* Session card */}
        <View style={styles.sessionCard}>
          <View style={styles.sessionContent}>
            <Text style={styles.sessionTitle}>Ready to practice</Text>

            <Text style={styles.sessionSubtitle}>
              Your session is live. Jump into a problem and keep the streak
              going.
            </Text>
          </View>

          <View style={styles.sessionBadge}>
            <Ionicons
              name="shield-checkmark"
              size={ms(21)}
              color={colors.primary}
            />
          </View>
        </View>

        {/* Quick practice */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick practice</Text>
          <Text style={styles.sectionHint}>Tap to start</Text>
        </View>

        <View style={styles.actions}>
          {actions.map((item) => (
            <Pressable
              style={({ pressed }) => [
                styles.actionCard,
                pressed && styles.buttonPressed,
              ]}
              key={item.title}
            >
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: item.background },
                ]}
              >
                <Ionicons name={item.icon} size={ms(22)} color={item.color} />
              </View>

              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>{item.title}</Text>
                <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={ms(17)}
                color={colors.textMuted}
              />
            </Pressable>
          ))}
        </View>

        {/* Weekly stats */}
        <View style={styles.weekHeader}>
          <Text style={styles.sectionTitle}>This week</Text>
        </View>

        <View style={styles.stats}>
          <StatCard value="1" label="Solved" dot={colors.accentGreen} />

          <StatCard value="0" label="Streak" dot={colors.accentOrange} />

          <StatCard value="0" label="Saved" dot={colors.accentBlue} />
        </View>
      </ScrollView>

      {/* Top fading blur */}
      <View pointerEvents="none" style={styles.topBlur}>
        <BlurView intensity={35} tint="dark" style={StyleSheet.absoluteFill} />

        <LinearGradient
          colors={[
            "#0a0a0c",
            "#0a0a0c",
            "rgba(10, 10, 12, 0.98)",
            "rgba(10, 10, 12, 0.90)",
            "rgba(10, 10, 12, 0.72)",
            "rgba(10, 10, 12, 0.48)",
            "rgba(10, 10, 12, 0.25)",
            "rgba(10, 10, 12, 0.08)",
            "rgba(10, 10, 12, 0.00)",
          ]}
          locations={[0, 0.08, 0.18, 0.3, 0.45, 0.6, 0.75, 0.9, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Bottom fading blur */}
      <View pointerEvents="none" style={styles.bottomBlur}>
        <BlurView intensity={35} tint="dark" style={StyleSheet.absoluteFill} />

        <LinearGradient
          colors={[
            "rgba(10, 10, 12, 0.00)",
            "rgba(10, 10, 12, 0.04)",
            "rgba(10, 10, 12, 0.12)",
            "rgba(10, 10, 12, 0.25)",
            "rgba(10, 10, 12, 0.42)",
            "rgba(10, 10, 12, 0.62)",
            "rgba(10, 10, 12, 0.82)",
            "#101013",
            "#101013",
          ]}
          locations={[0, 0.08, 0.18, 0.3, 0.45, 0.6, 0.75, 0.9, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingBottom: vs(1),
  },
  container: {
    paddingHorizontal: s(18.6),
    paddingTop: vs(15),
    marginTop: vs(15),
    paddingBottom: vs(60),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    height: vs(35.6),
    width: s(37.3),
    borderRadius: ms(12.5),
    backgroundColor: "#252820",
    borderWidth: s(1),
    borderColor: "#45483B",
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    color: "#F5F5F5",
    fontSize: ms(16.4),
    fontWeight: "800",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  welcome: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(11.18),
    marginTop: vs(19.59),
  },
  avatar: {
    height: vs(46.32),
    width: s(48.45),
    borderRadius: ms(25.08),
    borderWidth: ms(1.93),
    borderColor: colors.primary,
    backgroundColor: "#303033",
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeLabel: {
    color: "#A5A3AA",
    fontSize: ms(11.58),
  },
  username: {
    color: "#FFFFFF",
    fontSize: ms(19.29),
    fontWeight: "800",
    marginTop: vs(1.78),
  },
  sessionCard: {
    marginTop: vs(17.81),
    minHeight: vs(86.4),
    borderRadius: ms(19.29),
    borderWidth: ms(0.97),
    borderColor: "#53543D",
    backgroundColor: "#22251A",
    flexDirection: "row",
    alignItems: "center",
    padding: s(15.84),
    gap: s(9.32),
  },
  sessionContent: {
    flex: 1,
  },
  sessionTitle: {
    color: "#F5F5ED",
    fontSize: ms(15.43),
    fontWeight: "800",
    marginBottom: vs(4.45),
  },
  sessionSubtitle: {
    color: "#AAA99E",
    fontSize: ms(11.58),
    lineHeight: vs(16.03),
  },
  sessionBadge: {
    width: s(32.61),
    height: vs(31.17),
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: vs(23.16),
    marginBottom: vs(10.69),
  },
  sectionTitle: {
    color: "#F5F5F5",
    fontSize: ms(13.51),
    fontWeight: "800",
  },
  sectionHint: {
    color: "#A09DA5",
    fontSize: ms(10.61),
  },
  actions: {
    gap: vs(8.91),
  },
  actionCard: {
    minHeight: vs(67.69),
    backgroundColor: "#171619",
    borderRadius: ms(15.43),
    borderWidth: ms(0.97),
    borderColor: "#252428",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(13.05),
    gap: s(11.18),
  },
  actionIcon: {
    height: vs(37.41),
    width: s(39.13),
    borderRadius: ms(12.55),
    alignItems: "center",
    justifyContent: "center",
  },
  actionContent: {
    flex: 1,
    gap: vs(3.56),
  },
  actionTitle: {
    color: "#F5F5F5",
    fontSize: ms(12.54),
    fontWeight: "700",
  },
  actionSubtitle: {
    color: "#99969F",
    fontSize: ms(10.61),
  },
  weekHeader: {
    marginTop: vs(22.27),
    marginBottom: vs(10.69),
  },
  stats: {
    flexDirection: "row",
    gap: s(8.39),
  },
  statCard: {
    flex: 1,
    minHeight: vs(77.49),
    backgroundColor: "#171619",
    borderWidth: ms(0.97),
    borderColor: "#252428",
    borderRadius: ms(14.47),
    padding: s(11.18),
  },
  dot: {
    height: vs(5.34),
    width: s(5.59),
    borderRadius: ms(2.89),
    marginBottom: vs(8.02),
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: ms(17.36),
    fontWeight: "800",
  },
  statLabel: {
    color: "#99969F",
    fontSize: ms(9.65),
    marginTop: vs(2.67),
  },
  topBlur: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: vs(70),
    zIndex: 1,
    overflow: "hidden",
  },
  bottomBlur: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: vs(90),
    zIndex: 10,
    overflow: "hidden",
  },
});
