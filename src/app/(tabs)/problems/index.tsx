import React, { useMemo, useState } from "react";

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";

const GREEN = "#C5F477";
const BG = "#09090B";

type Difficulty = "Easy" | "Medium" | "Hard";

type Problem = {
  id: string;
  title: string;
  difficulty: Difficulty;
  topics: string[];
};

const PROBLEMS: Problem[] = [
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    difficulty: "Easy",
    topics: ["Dynamic Programming", "Math", "Memoization"],
  },
  {
    id: "valid-palindrome",
    title: "Valid Palindrome",
    difficulty: "Easy",
    topics: ["String", "Two Pointers"],
  },
];

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"] as const;

function ProblemCard({ item }: { item: Problem }) {
  const router = useRouter();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.problemCard,
        pressed && { opacity: 0.75 },
      ]}
      onPress={() => {
        router.navigate(`/problems/${item.id}`);
      }}
      accessibilityRole="button"
      accessibilityLabel={`Open ${item.title}`}
    >
      <Text style={styles.problemTitle}>{item.title}</Text>

      <View style={styles.difficultyContainer}>
        <Text style={styles.difficultyText}>
          {item.difficulty.toUpperCase()}
        </Text>
      </View>

      <View style={styles.topics}>
        {item.topics.map((topic) => (
          <View key={topic} style={styles.topicChip}>
            <Text style={styles.topicText}>{topic}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

export default function ProblemsScreen() {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [difficulty, setDifficulty] =
    useState<(typeof DIFFICULTIES)[number]>("All");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const filteredProblems = useMemo(() => {
    return PROBLEMS.filter((problem) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        problem.title.toLowerCase().includes(query) ||
        problem.topics.some((topic) => topic.toLowerCase().includes(query));

      const matchesDifficulty =
        difficulty === "All" || problem.difficulty === difficulty;

      const matchesTopic =
        selectedTopic === null || problem.topics.includes(selectedTopic);

      return matchesSearch && matchesDifficulty && matchesTopic;
    });
  }, [search, difficulty, selectedTopic]);

  const allTopics = [...new Set(PROBLEMS.flatMap((problem) => problem.topics))];

  const clearFilters = () => {
    setDifficulty("All");
    setSelectedTopic(null);
    setSearch("");
  };

  const hasFilters = difficulty !== "All" || selectedTopic !== null;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar style="light" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.heading}>Coding Problems</Text>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {filteredProblems.length} total
            </Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={19} color="#777780" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search problems..."
            placeholderTextColor="#77747D"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={19} color="#777780" />
            </Pressable>
          )}
        </View>

        {/* Filter button */}
        <Pressable
          style={[
            styles.filterButton,
            showFilters && styles.filterButtonActive,
          ]}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons name="options-outline" size={17} color="#E7E5EA" />

          <Text style={styles.filterButtonText}>Filters</Text>

          {hasFilters && <View style={styles.filterDot} />}
        </Pressable>

        {/* Filter panel */}
        {showFilters && (
          <View style={styles.filterPanel}>
            <View style={styles.filterHeading}>
              <Text style={styles.filterTitle}>Difficulty</Text>

              <Pressable onPress={clearFilters}>
                <Text style={styles.clearText}>Clear all</Text>
              </Pressable>
            </View>

            <View style={styles.filterChips}>
              {DIFFICULTIES.map((item) => {
                const active = difficulty === item;

                return (
                  <Pressable
                    key={item}
                    onPress={() => setDifficulty(item)}
                    style={[
                      styles.filterChip,
                      active && styles.filterChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        active && styles.filterChipTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.filterTitle, { marginTop: 17 }]}>Topics</Text>

            <View style={styles.filterChips}>
              {allTopics.map((topic) => {
                const active = selectedTopic === topic;

                return (
                  <Pressable
                    key={topic}
                    onPress={() => setSelectedTopic(active ? null : topic)}
                    style={[
                      styles.filterChip,
                      active && styles.filterChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        active && styles.filterChipTextActive,
                      ]}
                    >
                      {topic}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        {/* Problem list */}
        <View style={styles.problemList}>
          {filteredProblems.map((item) => (
            <ProblemCard key={item.id} item={item} />
          ))}
        </View>

        {/* Empty state */}
        {filteredProblems.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={32} color="#777780" />

            <Text style={styles.emptyTitle}>No problems found</Text>

            <Text style={styles.emptySubtitle}>
              Try another search or adjust your filters.
            </Text>

            <Pressable style={styles.resetButton} onPress={clearFilters}>
              <Text style={styles.resetText}>Clear filters</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 14,
    paddingTop: 2,
    paddingBottom: 25,
  },

  // Header

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 19,
  },

  heading: {
    color: "#F7F6F8",
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  countBadge: {
    backgroundColor: "#25291C",
    borderWidth: 1,
    borderColor: "#424833",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  countText: {
    color: "#D9EBA9",
    fontSize: 10,
    fontWeight: "600",
  },

  // Search

  searchContainer: {
    height: 46,
    borderRadius: 15,
    backgroundColor: "#171619",
    borderWidth: 1,
    borderColor: "#262429",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 12,
  },

  searchInput: {
    flex: 1,
    color: "#F5F5F5",
    fontSize: 13,
    paddingVertical: 0,
  },

  // Filters

  filterButton: {
    height: 42,
    marginTop: 11,
    borderRadius: 15,
    backgroundColor: "#171619",
    borderWidth: 1,
    borderColor: "#262429",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },

  filterButtonActive: {
    borderColor: "#53583D",
  },

  filterButtonText: {
    color: "#F2F0F3",
    fontSize: 13,
    fontWeight: "600",
  },

  filterDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GREEN,
  },

  filterPanel: {
    backgroundColor: "#171619",
    borderWidth: 1,
    borderColor: "#29272C",
    borderRadius: 16,
    padding: 14,
    marginTop: 10,
  },

  filterHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  filterTitle: {
    color: "#F3F1F4",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 11,
  },

  clearText: {
    color: GREEN,
    fontSize: 11,
    marginBottom: 11,
  },

  filterChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  filterChip: {
    backgroundColor: "#242226",
    borderWidth: 1,
    borderColor: "#343137",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  filterChipActive: {
    backgroundColor: "#303822",
    borderColor: "#7C944B",
  },

  filterChipText: {
    color: "#AAA6AF",
    fontSize: 11,
  },

  filterChipTextActive: {
    color: GREEN,
    fontWeight: "700",
  },

  // Problem cards

  problemList: {
    marginTop: 19,
    gap: 12,
  },

  problemCard: {
    minHeight: 116,
    backgroundColor: "#171518",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#29262B",
    padding: 15,
  },

  problemTitle: {
    color: "#F5F3F6",
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 8,
  },

  difficultyContainer: {
    alignSelf: "flex-start",
    backgroundColor: "#20332A",
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 4,
    marginBottom: 11,
  },

  difficultyText: {
    color: "#9CE5B9",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.4,
  },

  topics: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },

  topicChip: {
    backgroundColor: "#222024",
    borderWidth: 1,
    borderColor: "#302D33",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  topicText: {
    color: "#AAA6AF",
    fontSize: 10,
  },

  // Empty state

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 85,
  },

  emptyTitle: {
    color: "#F4F2F5",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 15,
  },

  emptySubtitle: {
    color: "#89858E",
    fontSize: 12,
    marginTop: 7,
    textAlign: "center",
  },

  resetButton: {
    backgroundColor: "#252B1E",
    borderRadius: 10,
    paddingHorizontal: 17,
    paddingVertical: 10,
    marginTop: 18,
  },

  resetText: {
    color: GREEN,
    fontSize: 12,
    fontWeight: "700",
  },
});
