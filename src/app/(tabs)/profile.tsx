import Heatmap, { generateYearData } from "@/components/Heatmap";
import { useSession } from "@/hooks/use-session";
import { supabase } from "@/lib/supabase";
import { colors } from "@/theme/colors";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ms, s, vs } from "react-native-size-matters";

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
  const { session } = useSession();

  const username =
    session?.user.user_metadata?.full_name ||
    session?.user.user_metadata?.user_name ||
    "Guest";

  const userEmail = session?.user.email || "guest@example.com";

  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOutPress = () => {
    // console.log("Sign out pressed");
    // console.log(JSON.stringify(session?.user, null, 2));
    setShowSignOutModal(true);
  };

  const confirmSignOut = async () => {
    try {
      setIsSigningOut(true);

      const { error } = await supabase.auth.signOut();

      if (error) {
        Alert.alert("Sign out failed", error.message);
        return;
      }

      setShowSignOutModal(false);
    } catch (error) {
      console.error("Sign out error:", error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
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

          <Text style={styles.username}>{username}</Text>
          <Text style={styles.email}>{userEmail}</Text>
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
          onPress={handleSignOutPress}
        >
          <Ionicons
            name="log-out-outline"
            size={ms(17.36)}
            color={colors.danger}
          />

          <Text style={styles.signOutText}>Sign out</Text>
        </Pressable>
      </ScrollView>
      <Modal
        visible={showSignOutModal}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setShowSignOutModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setShowSignOutModal(false)}
          />

          <View style={styles.confirmModal}>
            {/* Icon */}
            <View style={styles.signOutIcon}>
              <Ionicons name="log-out-outline" size={ms(27)} color="#E57373" />
            </View>

            {/* Title */}
            <Text style={styles.modalTitle}>Sign out?</Text>

            {/* Description */}
            <Text style={styles.modalDescription}>
              Are you sure you want to sign out of your account? You'll need to
              log in again to continue.
            </Text>

            {/* Buttons */}
            <View style={styles.modalButtons}>
              <Pressable
                onPress={() => setShowSignOutModal(false)}
                disabled={isSigningOut}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </Pressable>

              <Pressable
                onPress={confirmSignOut}
                disabled={isSigningOut}
                style={styles.modalSignOutButton}
              >
                {isSigningOut ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.signOutButtonText}>Sign out</Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    height: vs(61.69),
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

  // Modal overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.72)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: s(25),
  },

  // Confirmation card
  confirmModal: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: ms(20),
    padding: s(22),
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },

  // Icon container
  signOutIcon: {
    width: s(58),
    height: s(58),
    borderRadius: ms(30),
    backgroundColor: "#382322",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: vs(16),
  },

  // Title
  modalTitle: {
    color: colors.text,
    fontSize: ms(18),
    fontWeight: "800",
    marginBottom: vs(9),
  },

  // Description
  modalDescription: {
    color: colors.textSecondary,
    fontSize: ms(11),
    lineHeight: vs(19),
    textAlign: "center",
    marginBottom: vs(23),
  },

  // Buttons container
  modalButtons: {
    flexDirection: "row",
    width: "100%",
    gap: s(10),
  },

  // Cancel button
  cancelButton: {
    flex: 1,
    height: vs(44),
    borderRadius: ms(11),
    backgroundColor: colors.surfaceElevated,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },

  cancelButtonText: {
    color: colors.text,
    fontSize: ms(11),
    fontWeight: "700",
  },

  // Modal sign out button
  modalSignOutButton: {
    flex: 1,
    height: vs(44),
    borderRadius: ms(11),
    backgroundColor: "#D9534F",
    justifyContent: "center",
    alignItems: "center",
  },

  signOutButtonText: {
    color: "#FFFFFF",
    fontSize: ms(11),
    fontWeight: "800",
  },
});
