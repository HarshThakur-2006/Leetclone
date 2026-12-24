import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { s, vs, ms } from "react-native-size-matters";

import { colors } from "@/theme/colors";

const problem = {
  title: "Climbing Stairs",
  difficulty: "EASY",
  category: "Dynamic Programming",
  topic: "Math",

  description:
    "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",

  examples: [
    {
      input: "n = 4",
      output: "5",
      explanation:
        "There are five ways to climb to the top:\n1. 1 step + 1 step + 1 step + 1 step\n2. 1 step + 1 step + 2 steps\n3. 1 step + 2 steps + 1 step\n4. 2 steps + 1 step + 1 step\n5. 2 steps + 2 steps",
    },
    {
      input: "n = 3",
      output: "3",
      explanation:
        "There are three ways to climb to the top:\n1. 1 step + 1 step + 1 step\n2. 1 step + 2 steps\n3. 2 steps + 1 step",
    },
    {
      input: "n = 2",
      output: "2",
      explanation:
        "There are two ways to climb to the top:\n1. 1 step + 1 step\n2. 2 steps",
    },
  ],

  constraints: ["1 <= n <= 45"],

  hints: [
    "To reach the nth step, you can either come from the (n-1)th step or the (n-2)th step.",
  ],

  tags: ["Dynamic Programming", "Math", "Memoization"],
};

const tabs = [
  { label: "Description", icon: "document-text-outline" as const },
  { label: "Solutions", icon: "lock-closed-outline" as const },
  { label: "Submissions", icon: "code-slash-outline" as const },
];

export default function ProblemDetailsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Description");
  const { id } = useLocalSearchParams();

  const handleSolve = () => {
    router.push(`/problems/${problem.title}/solve`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={ms(20)} color={colors.text} />
        </Pressable>

        <Text style={styles.headerTitle}>Problem Details</Text>
      </View>

      {/* Scrollable content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Problem heading */}

        <View style={styles.problemHeader}>
          <View style={styles.titleRow}>
            <Text style={styles.problemTitle}>{problem.title}</Text>

            <View style={styles.difficultyBadge}>
              <Text style={styles.difficultyText}>{problem.difficulty}</Text>
            </View>
          </View>

          <View style={styles.metadataRow}>
            <View style={styles.categoryContainer}>
              <Ionicons
                name="pricetag-outline"
                size={ms(13)}
                color={colors.primary}
              />

              <Text style={styles.categoryText}>
                {problem.category} · {problem.topic}
              </Text>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.reportButton,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Ionicons
                name="bug-outline"
                size={ms(13)}
                color={colors.textSecondary}
              />
              <Text style={styles.reportText}>Report bug</Text>
            </Pressable>
          </View>
        </View>

        {/* Tabs */}

        <View style={styles.tabsContainer}>
          {tabs.map((tab) => {
            const active = activeTab === tab.label;

            return (
              <Pressable
                key={tab.label}
                onPress={() => setActiveTab(tab.label)}
                style={[styles.tab, active && styles.activeTab]}
              >
                <Ionicons
                  name={tab.icon}
                  size={ms(14)}
                  color={active ? colors.accentOrange : colors.textSecondary}
                />

                <Text
                  numberOfLines={1}
                  style={[styles.tabText, active && styles.activeTabText]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Description */}

        {activeTab === "Description" && (
          <View>
            <Text style={styles.description}>{problem.description}</Text>

            {/* Examples */}

            {problem.examples.map((example, index) => (
              <View key={index} style={styles.section}>
                <Text style={styles.sectionTitle}>Example {index + 1}</Text>

                <View style={styles.exampleCard}>
                  <Text style={styles.exampleText}>Input: {example.input}</Text>

                  <Text style={styles.exampleText}>
                    Output: {example.output}
                  </Text>

                  <Text style={styles.explanation}>{example.explanation}</Text>
                </View>
              </View>
            ))}

            {/* Constraints */}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Constraints</Text>

              {problem.constraints.map((item) => (
                <Text key={item} style={styles.bodyText}>
                  {"•  "}
                  {item}
                </Text>
              ))}
            </View>

            {/* Hints */}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Hints</Text>

              {problem.hints.map((hint, index) => (
                <Text key={index} style={styles.bodyText}>
                  {hint}
                </Text>
              ))}
            </View>

            {/* Tags */}

            <View style={styles.section}>
              <Text style={styles.tagHeading}>TAGS</Text>

              <View style={styles.tagsContainer}>
                {problem.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Solutions */}

        {activeTab === "Solutions" && (
          <View style={styles.emptyState}>
            <Ionicons
              name="bulb-outline"
              size={ms(32)}
              color={colors.textMuted}
            />

            <Text style={styles.emptyTitle}>Solutions</Text>

            <Text style={styles.emptyDescription}>
              Solutions will be available here.
            </Text>
          </View>
        )}

        {/* Submissions */}

        {activeTab === "Submissions" && (
          <View style={styles.submissionsContainer}>
            {[
              {
                id: "1",
                status: "ERROR",
                date: "5 Jul, 2:19 pm",
                language: "javascript",
                runtime: null,
                memory: null,
              },
              {
                id: "2",
                status: "ACCEPTED",
                date: "4 Jul, 11:25 am",
                language: "javascript",
                runtime: "0.286 s",
                memory: "41472 KB",
              },
            ].map((submission) => {
              const accepted = submission.status === "ACCEPTED";

              return (
                <Pressable
                  key={submission.id}
                  onPress={() => {
                    // Open submission details later
                  }}
                  style={({ pressed }) => [
                    styles.submissionCard,
                    pressed && { opacity: 0.75 },
                  ]}
                >
                  {/* Top row */}

                  <View style={styles.submissionHeader}>
                    <View
                      style={[
                        styles.submissionBadge,
                        accepted
                          ? styles.acceptedBadge
                          : styles.submissionErrorBadge,
                      ]}
                    >
                      <Text
                        style={[
                          styles.submissionBadgeText,
                          accepted
                            ? styles.acceptedText
                            : styles.submissionErrorText,
                        ]}
                      >
                        {submission.status}
                      </Text>
                    </View>

                    <Text style={styles.submissionDate}>{submission.date}</Text>
                  </View>

                  {/* Bottom row */}

                  <View style={styles.submissionMetadata}>
                    <View style={styles.submissionLanguage}>
                      <Ionicons
                        name="code-slash-outline"
                        size={ms(13)}
                        color={colors.textSecondary}
                      />

                      <Text style={styles.submissionMetaText}>
                        {submission.language}
                      </Text>
                    </View>

                    {submission.runtime && (
                      <>
                        <View style={styles.submissionMetric}>
                          <Ionicons
                            name="time-outline"
                            size={ms(13)}
                            color={colors.textSecondary}
                          />

                          <Text style={styles.submissionMetaText}>
                            {submission.runtime}
                          </Text>
                        </View>

                        <View style={styles.submissionMetric}>
                          <Ionicons
                            name="hardware-chip-outline"
                            size={ms(13)}
                            color={colors.textSecondary}
                          />

                          <Text style={styles.submissionMetaText}>
                            {submission.memory}
                          </Text>
                        </View>
                      </>
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Fixed bottom button */}

      <View style={styles.bottomContainer}>
        <Pressable
          onPress={handleSolve}
          style={({ pressed }) => [
            styles.solveButton,
            pressed && { opacity: 0.8 },
          ]}
        >
          <Text style={styles.solveButtonText}>Solve</Text>
          <Ionicons name="play-outline" size={ms(18)} color="#17110B" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    height: vs(48),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(18),
    gap: s(13),
  },

  backButton: {
    width: s(34),
    height: vs(34),
    borderRadius: ms(20),
    backgroundColor: colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    color: colors.text,
    fontSize: ms(15),
    fontWeight: "700",
  },

  scrollContent: {
    paddingHorizontal: s(19),
    paddingBottom: vs(20),
  },

  problemHeader: {
    paddingTop: vs(14),
    paddingBottom: vs(17),
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: s(10),
  },

  problemTitle: {
    color: colors.text,
    fontSize: ms(20),
    fontWeight: "800",
    flex: 1,
  },

  difficultyBadge: {
    backgroundColor: "#193027",
    paddingHorizontal: s(10),
    paddingVertical: vs(4),
    borderRadius: ms(5),
  },

  difficultyText: {
    color: colors.success,
    fontSize: ms(9),
    fontWeight: "800",
  },

  metadataRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: vs(12),
    gap: s(7),
  },

  categoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(6),
    flexShrink: 1,
  },

  categoryText: {
    color: colors.textSecondary,
    fontSize: ms(10),
  },

  reportButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5),
    backgroundColor: colors.surface,
    paddingHorizontal: s(9),
    paddingVertical: vs(7),
    borderRadius: ms(8),
  },

  reportText: {
    color: colors.textSecondary,
    fontSize: ms(10),
  },

  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    marginBottom: vs(16),
  },

  tab: {
    flex: 1,
    minHeight: vs(43),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(5),
    borderBottomWidth: vs(2),
    borderBottomColor: "transparent",
  },

  activeTab: {
    borderBottomColor: colors.accentOrange,
  },

  tabText: {
    color: colors.textSecondary,
    fontSize: ms(10),
  },

  activeTabText: {
    color: colors.accentOrange,
    fontWeight: "700",
  },

  description: {
    color: colors.textSecondary,
    fontSize: ms(11),
    lineHeight: vs(21),
    marginBottom: vs(20),
  },

  section: {
    marginBottom: vs(20),
  },

  sectionTitle: {
    color: colors.text,
    fontSize: ms(13),
    fontWeight: "800",
    marginBottom: vs(10),
  },

  exampleCard: {
    backgroundColor: colors.surface,
    borderRadius: ms(12),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: s(14),
    gap: vs(9),
  },

  exampleText: {
    color: colors.textSecondary,
    fontSize: ms(10),
    lineHeight: vs(17),
  },

  explanation: {
    color: colors.textSecondary,
    fontSize: ms(10),
    lineHeight: vs(16),
    marginTop: vs(2),
  },

  bodyText: {
    color: colors.textSecondary,
    fontSize: ms(11),
    lineHeight: vs(21),
  },

  tagHeading: {
    color: colors.textMuted,
    fontSize: ms(10),
    letterSpacing: 1,
    marginBottom: vs(10),
  },

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: s(8),
  },

  tag: {
    backgroundColor: colors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: ms(20),
    paddingHorizontal: s(12),
    paddingVertical: vs(7),
  },

  tagText: {
    color: colors.textSecondary,
    fontSize: ms(10),
  },

  emptyState: {
    minHeight: vs(260),
    alignItems: "center",
    justifyContent: "center",
    gap: vs(10),
  },

  emptyTitle: {
    color: colors.text,
    fontSize: ms(15),
    fontWeight: "700",
  },

  emptyDescription: {
    color: colors.textMuted,
    fontSize: ms(11),
  },

  submissionsContainer: {
    paddingTop: vs(2),
    gap: vs(12),
  },

  submissionCard: {
    backgroundColor: colors.surface,
    borderRadius: ms(13),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingHorizontal: s(14),
    paddingVertical: vs(13),
    gap: vs(11),
  },

  submissionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: s(8),
  },

  submissionBadge: {
    paddingHorizontal: s(9),
    paddingVertical: vs(4),
    borderRadius: ms(5),
  },

  acceptedBadge: {
    backgroundColor: "#19382D",
  },

  submissionErrorBadge: {
    backgroundColor: "#38271F",
  },

  submissionBadgeText: {
    fontSize: ms(9),
    fontWeight: "800",
  },

  acceptedText: {
    color: colors.success,
  },

  submissionErrorText: {
    color: colors.warning,
  },

  submissionDate: {
    color: colors.textMuted,
    fontSize: ms(10),
  },

  submissionMetadata: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: s(12),
  },

  submissionLanguage: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5),
  },

  submissionMetric: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5),
  },

  submissionMetaText: {
    color: colors.textSecondary,
    fontSize: ms(10),
  },

  bottomContainer: {
    backgroundColor: colors.background,
    paddingTop: vs(10),
    paddingBottom: vs(10),
  },

  solveButton: {
    height: vs(47),
    marginHorizontal: s(19),
    borderRadius: ms(13),
    backgroundColor: colors.accentOrange,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(8),
  },

  solveButtonText: {
    color: "#17110B",
    fontSize: ms(14),
    fontWeight: "800",
  },
});
