import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { s, vs, ms } from "react-native-size-matters";
import { colors } from "@/theme/colors";
import Heatmap, { generateYearData } from "@/components/Heatmap";

function StatCard({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statDot, { backgroundColor: color }]} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const handleSignOut = () => {
    console.log("Sign out pressed");
  };

  const data = generateYearData();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>
            Manage your MobLeet account.
          </Text>
        </View>

        {/* Profile */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={ms(41.48)}
              color={colors.textSecondary}
            />
          </View>

          <Text style={styles.username}>Harsh Thakur</Text>
          <Text style={styles.email}>example@gmail.com</Text>
        </View>

        {/* Statistics */}
        <View style={styles.stats}>
          <StatCard value="1" label="Solved" color={colors.accentGreen} />

          <StatCard value="2" label="Submissions" color={colors.accentOrange} />

          <StatCard value="2" label="Active days" color={colors.accentBlue} />
        </View>

        {/* Activity */}
        <View style={styles.activityCard}>
          <View style={styles.activityHeader}>
            <Text style={styles.activityTitle}>Activity</Text>
            <Text style={styles.activeDays}>2 active days</Text>
          </View>

          <Text style={styles.activitySubtitle}>
            2 submissions in the last year
          </Text>

          <Heatmap data={data} />
        </View>

        {/* Sign out */}
        <Pressable
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleSignOut}
        >
          <Ionicons
            name="log-out-outline"
            size={ms(17.36)}
            color={colors.danger}
          />

          <Text style={styles.signOutText}>Sign out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: s(13.98),
    paddingBottom: vs(21.38),
    marginTop: vs(15),
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: vs(14.25),
  },

  headerSubtitle: {
    color: colors.textSecondary,
    fontSize: ms(11.58),
  },

  // Profile
  profileCard: {
    minHeight: vs(156.77),
    backgroundColor: colors.surface,
    borderRadius: ms(21.23),
    borderWidth: ms(0.97),
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: vs(15.14),
  },

  avatar: {
    width: s(70.77),
    height: vs(67.69),
    borderRadius: ms(38.58),
    backgroundColor: colors.surfaceElevated,
    borderWidth: ms(1.93),
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: vs(14.25),
  },

  username: {
    color: colors.text,
    fontSize: ms(17.36),
    fontWeight: "800",
  },

  email: {
    color: colors.textSecondary,
    fontSize: ms(11.58),
    marginTop: vs(4.45),
  },

  // Statistics
  stats: {
    flexDirection: "row",
    gap: s(8.39),
    marginTop: vs(13.36),
  },

  statCard: {
    flex: 1,
    minHeight: vs(72.15),
    backgroundColor: colors.surface,
    borderRadius: ms(14.47),
    borderWidth: ms(0.97),
    borderColor: colors.border,
    padding: s(11.18),
  },

  statDot: {
    width: s(5.59),
    height: vs(5.34),
    borderRadius: ms(2.89),
    marginBottom: vs(8.91),
  },

  statValue: {
    color: colors.text,
    fontSize: ms(16.39),
    fontWeight: "800",
  },

  statLabel: {
    color: colors.textSecondary,
    fontSize: ms(9.65),
    marginTop: vs(3.56),
  },

  // Activity
  activityCard: {
    backgroundColor: colors.surface,
    borderWidth: ms(0.97),
    borderColor: colors.border,
    borderRadius: ms(19.29),
    padding: s(13.05),
    marginTop: vs(16.92),
  },

  activityHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  activityTitle: {
    color: colors.text,
    fontSize: ms(13.51),
    fontWeight: "800",
  },

  activeDays: {
    color: colors.textSecondary,
    fontSize: ms(10.61),
  },

  activitySubtitle: {
    color: colors.textSecondary,
    fontSize: ms(11.58),
    marginTop: vs(6.23),
  },

  // Sign out
  signOutButton: {
    height: vs(43.64),
    backgroundColor: colors.surface,
    borderWidth: ms(0.97),
    borderColor: colors.border,
    borderRadius: ms(14.47),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(8.39),
    marginTop: vs(19.59),
  },

  signOutText: {
    color: colors.danger,
    fontSize: ms(13.51),
    fontWeight: "700",
  },

  buttonPressed: {
    opacity: 0.7,
  },
});
