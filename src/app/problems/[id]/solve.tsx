import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { s, vs, ms } from "react-native-size-matters";

import { colors } from "@/theme/colors";

const languages = ["JavaScript", "TypeScript", "Python", "Java", "C++"];

const starterCodes: Record<string, string> = {
  JavaScript: `/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
  // Write your code here
}

// Parse input and execute
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on('line', (line) => {
  const n = parseInt(line.trim());
  const result = climbStairs(n);

  console.log(result);
  rl.close();
});`,

  TypeScript: `function climbStairs(n: number): number {
  // Write your code here
  return 0;
}`,

  Python: `def climbStairs(n: int) -> int:
    # Write your code here
    return 0`,

  Java: `class Solution {
    public int climbStairs(int n) {
        // Write your code here
        return 0;
    }
}`,

  "C++": `class Solution {
public:
    int climbStairs(int n) {
        // Write your code here
        return 0;
    }
}`,
};

const sampleCases = [
  {
    input: "n = 4",
    expectedOutput: "5",
  },
  {
    input: "n = 3",
    expectedOutput: "3",
  },
  {
    input: "n = 2",
    expectedOutput: "2",
  },
];

const runResults = [
  {
    caseNumber: 1,
    input: "2",
    expected: "2",
    output: "(empty)",
    stderr: 'CodeBox 401: {"error":"Invalid or revoked token"}',
    status: "ERROR",
  },
  {
    caseNumber: 2,
    input: "3",
    expected: "3",
    output: "(empty)",
    stderr: 'CodeBox 401: {"error":"Invalid or revoked token"}',
    status: "ERROR",
  },
  {
    caseNumber: 3,
    input: "4",
    expected: "5",
    output: "(empty)",
    stderr: 'CodeBox 401: {"error":"Invalid or revoked token"}',
    status: "ERROR",
  },
];

export default function CodeEditorScreen() {
  const router = useRouter();

  const [language, setLanguage] = useState("JavaScript");
  const [code, setCode] = useState(starterCodes.JavaScript);

  const [activeCase, setActiveCase] = useState(0);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);

  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "pending">(
    "idle",
  );

  const [resultsVisible, setResultsVisible] = useState(false);

  const selectedCase = sampleCases[activeCase];

  // Change language

  const handleLanguageChange = (nextLanguage: string) => {
    setLanguage(nextLanguage);
    setCode(starterCodes[nextLanguage]);
    setLanguageModalVisible(false);
  };

  // Reset editor

  const handleReset = () => {
    setCode(starterCodes[language]);
  };

  // Submit solution

  const handleSubmit = () => {
    // Connect your code execution API here.
    // This button currently provides UI interaction only.

    // setSubmissionStatus("pending");
    setResultsVisible(true);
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

        <Text style={styles.headerTitle} numberOfLines={1}>
          Climbing Stairs
        </Text>

        <Pressable
          onPress={() => setLanguageModalVisible(true)}
          style={styles.languageButton}
        >
          <View style={styles.jsBadge}>
            <Text style={styles.jsText}>
              {language === "JavaScript"
                ? "JS"
                : language === "TypeScript"
                  ? "TS"
                  : language === "Python"
                    ? "PY"
                    : language === "Java"
                      ? "JV"
                      : "C+"}
            </Text>
          </View>

          <Text style={styles.languageText}>{language}</Text>

          <Ionicons
            name="chevron-down"
            size={ms(14)}
            color={colors.textSecondary}
          />
        </Pressable>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        {/* Editor and sample cases */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Code editor */}

          <View style={styles.editorCard}>
            <View style={styles.editorToolbar}>
              <Pressable onPress={handleReset} hitSlop={10}>
                <Ionicons
                  name="refresh-outline"
                  size={ms(19)}
                  color={colors.textSecondary}
                />
              </Pressable>

              <Pressable
                onPress={() => setCode(starterCodes[language])}
                hitSlop={10}
              >
                <Ionicons
                  name="sync-outline"
                  size={ms(19)}
                  color={colors.textSecondary}
                />
              </Pressable>
            </View>

            <TextInput
              value={code}
              onChangeText={(value) => {
                setCode(value);
                setSubmissionStatus("idle");
              }}
              multiline
              autoCapitalize="none"
              autoCorrect={false}
              spellCheck={false}
              textAlignVertical="top"
              selectionColor={colors.primary}
              scrollEnabled={false}
              style={styles.codeInput}
              placeholder="Write your solution here..."
              placeholderTextColor={colors.textMuted}
            />
          </View>

          {/* Sample cases heading */}

          <View style={styles.sampleHeading}>
            <View style={styles.sampleIcon}>
              <Ionicons
                name="flask-outline"
                size={ms(17)}
                color={colors.accentOrange}
              />
            </View>

            <Text style={styles.sampleTitle}>Sample Cases</Text>
          </View>

          {/* Sample case tabs */}

          <View style={styles.caseTabs}>
            {sampleCases.map((item, index) => {
              const active = activeCase === index;

              return (
                <Pressable
                  key={index}
                  onPress={() => {
                    setActiveCase(index);
                    setSubmissionStatus("idle");
                  }}
                  style={[styles.caseTab, active && styles.activeCaseTab]}
                >
                  <Text
                    style={[
                      styles.caseTabText,
                      active && styles.activeCaseTabText,
                    ]}
                  >
                    Case {index + 1}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Input */}

          <Text style={styles.fieldLabel}>Input</Text>

          <View style={styles.ioCard}>
            <Text style={styles.ioText}>{selectedCase.input}</Text>
          </View>

          {/* Expected output */}

          <Text style={styles.fieldLabel}>Expected Output</Text>

          <View style={styles.ioCard}>
            <Text style={styles.ioText}>{selectedCase.expectedOutput}</Text>
          </View>

          {/* Submission status */}

          {submissionStatus === "pending" && (
            <View style={styles.statusCard}>
              <Ionicons
                name="information-circle-outline"
                size={ms(17)}
                color={colors.warning}
              />

              <Text style={styles.statusText}>
                Connect your code execution API to submit solutions.
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Fixed submit button */}

        <View style={styles.bottomContainer}>
          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.submitButton,
              pressed && { opacity: 0.8 },
            ]}
          >
            <Text style={styles.submitButtonText}>Submit Solution</Text>

            <Ionicons name="play-outline" size={ms(18)} color="#17110B" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      {/* Language selector */}

      <Modal
        visible={languageModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setLanguageModalVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setLanguageModalVisible(false)}
        >
          <Pressable
            style={styles.languageModal}
            onPress={(event) => event.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Language</Text>

              <Pressable
                onPress={() => setLanguageModalVisible(false)}
                hitSlop={10}
              >
                <Ionicons
                  name="close"
                  size={ms(21)}
                  color={colors.textSecondary}
                />
              </Pressable>
            </View>

            {languages.map((item) => {
              const active = language === item;

              return (
                <Pressable
                  key={item}
                  onPress={() => handleLanguageChange(item)}
                  style={styles.languageOption}
                >
                  <Text
                    style={[
                      styles.languageOptionText,
                      active && styles.selectedLanguageText,
                    ]}
                  >
                    {item}
                  </Text>

                  {active && (
                    <Ionicons
                      name="checkmark-circle"
                      size={ms(19)}
                      color={colors.primary}
                    />
                  )}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>

      {/* Run Results Bottom Sheet */}

      <Modal
        visible={resultsVisible}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setResultsVisible(false)}
      >
        <View style={styles.resultsOverlay}>
          {/* Backdrop */}

          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setResultsVisible(false)}
          />

          {/* Bottom Sheet */}

          <View style={styles.resultsSheet}>
            {/* Drag Handle */}

            <View style={styles.dragHandle} />

            {/* Header */}

            <View style={styles.resultsHeader}>
              <Text style={styles.resultsTitle}>Run results</Text>

              <Pressable onPress={() => setResultsVisible(false)} hitSlop={12}>
                <Ionicons
                  name="close"
                  size={ms(21)}
                  color={colors.textSecondary}
                />
              </Pressable>
            </View>

            {/* Results List */}

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.resultsContent}
            >
              {runResults.map((result) => (
                <View key={result.caseNumber} style={styles.resultCard}>
                  {/* Case Header */}

                  <View style={styles.resultCardHeader}>
                    <Text style={styles.caseTitle}>
                      Case {result.caseNumber}
                    </Text>

                    <View style={styles.errorBadge}>
                      <Text style={styles.errorBadgeText}>{result.status}</Text>
                    </View>
                  </View>

                  {/* Input */}

                  <View style={styles.resultField}>
                    <Text style={styles.resultLabel}>INPUT</Text>

                    <Text style={styles.resultValue}>{result.input}</Text>
                  </View>

                  {/* Expected */}

                  <View style={styles.resultField}>
                    <Text style={styles.resultLabel}>EXPECTED</Text>

                    <Text style={styles.resultValue}>{result.expected}</Text>
                  </View>

                  {/* Output */}

                  <View style={styles.resultField}>
                    <Text style={styles.resultLabel}>OUTPUT</Text>

                    <Text style={styles.emptyOutput}>{result.output}</Text>
                  </View>

                  {/* Stderr */}

                  <View style={styles.resultField}>
                    <Text style={styles.resultLabel}>STDERR</Text>

                    <Text style={styles.stderrText}>{result.stderr}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  keyboardContainer: {
    flex: 1,
  },

  // Header

  header: {
    height: vs(48),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: s(17),
    gap: s(11),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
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
    flex: 1,
    color: colors.text,
    fontSize: ms(14),
    fontWeight: "700",
  },

  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5),
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: s(8),
    paddingVertical: vs(6),
    borderRadius: ms(8),
  },

  jsBadge: {
    backgroundColor: "#F7DF1E",
    borderRadius: ms(3),
    paddingHorizontal: s(4),
    paddingVertical: vs(2),
  },

  jsText: {
    color: "#171717",
    fontSize: ms(9),
    fontWeight: "900",
  },

  languageText: {
    color: colors.text,
    fontSize: ms(10),
    fontWeight: "600",
  },

  // Scroll content

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: s(18),
    paddingTop: vs(12),
    paddingBottom: vs(20),
  },

  // Editor

  editorCard: {
    backgroundColor: "#111114",
    borderRadius: ms(13),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.borderStrong,
    overflow: "hidden",
  },

  editorToolbar: {
    height: vs(37),
    flexDirection: "row",
    alignItems: "center",
    gap: s(17),
    paddingHorizontal: s(13),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },

  codeInput: {
    minHeight: vs(330),
    padding: s(13),
    paddingTop: vs(13),
    color: "#D6D6DE",
    fontSize: ms(11),
    lineHeight: vs(20),
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    textAlignVertical: "top",
  },

  // Sample cases

  sampleHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(9),
    marginTop: vs(21),
    marginBottom: vs(10),
  },

  sampleIcon: {
    width: s(27),
    height: vs(27),
    backgroundColor: colors.featureOrange,
    borderRadius: ms(8),
    alignItems: "center",
    justifyContent: "center",
  },

  sampleTitle: {
    color: colors.text,
    fontSize: ms(13),
    fontWeight: "800",
  },

  caseTabs: {
    flexDirection: "row",
    gap: s(9),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    marginBottom: vs(15),
  },

  caseTab: {
    minWidth: s(60),
    alignItems: "center",
    paddingHorizontal: s(9),
    paddingVertical: vs(10),
    borderBottomWidth: vs(2),
    borderBottomColor: "transparent",
  },

  activeCaseTab: {
    borderBottomColor: colors.accentOrange,
  },

  caseTabText: {
    color: colors.textSecondary,
    fontSize: ms(11),
  },

  activeCaseTabText: {
    color: colors.accentOrange,
    fontWeight: "700",
  },

  // Input and output

  fieldLabel: {
    color: colors.textSecondary,
    fontSize: ms(11),
    marginBottom: vs(8),
    marginTop: vs(5),
  },

  ioCard: {
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: ms(12),
    minHeight: vs(43),
    justifyContent: "center",
    paddingHorizontal: s(14),
    marginBottom: vs(15),
  },

  ioText: {
    color: colors.text,
    fontSize: ms(11),
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },

  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(8),
    padding: s(12),
    backgroundColor: colors.featureOrange,
    borderRadius: ms(10),
    marginTop: vs(5),
  },

  statusText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: ms(10),
    lineHeight: vs(16),
  },

  // Bottom button

  bottomContainer: {
    backgroundColor: colors.background,
    paddingTop: vs(10),
    paddingBottom: vs(10),
  },

  submitButton: {
    height: vs(47),
    marginHorizontal: s(18),
    borderRadius: ms(13),
    backgroundColor: colors.accentOrange,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(8),
  },

  submitButtonText: {
    color: "#17110B",
    fontSize: ms(14),
    fontWeight: "800",
  },

  // Language modal

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.72)",
    justifyContent: "center",
    paddingHorizontal: s(28),
  },

  languageModal: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: ms(15),
    borderWidth: 1,
    borderColor: colors.borderStrong,
    paddingHorizontal: s(16),
    paddingVertical: vs(13),
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: vs(10),
  },

  modalTitle: {
    color: colors.text,
    fontSize: ms(15),
    fontWeight: "800",
  },

  languageOption: {
    minHeight: vs(44),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },

  languageOptionText: {
    color: colors.textSecondary,
    fontSize: ms(12),
  },

  selectedLanguageText: {
    color: colors.primary,
    fontWeight: "700",
  },

  // Run Results Bottom Sheet

  resultsOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    justifyContent: "flex-end",
  },

  resultsSheet: {
    height: "70%",
    maxHeight: vs(720),
    backgroundColor: colors.surface,
    borderTopLeftRadius: ms(20),
    borderTopRightRadius: ms(20),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.borderStrong,
    paddingTop: vs(10),
    paddingBottom: vs(12),
    overflow: "hidden",
  },

  dragHandle: {
    width: s(35),
    height: vs(4),
    borderRadius: ms(5),
    backgroundColor: colors.textMuted,
    alignSelf: "center",
    marginBottom: vs(17),
  },

  resultsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: s(19),
    paddingBottom: vs(15),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },

  resultsTitle: {
    color: colors.text,
    fontSize: ms(15),
    fontWeight: "800",
  },

  resultsContent: {
    paddingHorizontal: s(18),
    paddingTop: vs(12),
    paddingBottom: vs(20),
  },

  resultCard: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: ms(13),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.borderStrong,
    padding: s(14),
    marginBottom: vs(12),
  },

  resultCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: vs(10),
  },

  caseTitle: {
    color: colors.text,
    fontSize: ms(11),
    fontWeight: "800",
  },

  errorBadge: {
    backgroundColor: "#38271F",
    paddingHorizontal: s(9),
    paddingVertical: vs(4),
    borderRadius: ms(5),
  },

  errorBadgeText: {
    color: colors.warning,
    fontSize: ms(9),
    fontWeight: "800",
  },

  resultField: {
    marginBottom: vs(8),
  },

  resultLabel: {
    color: colors.textMuted,
    fontSize: ms(9),
    letterSpacing: 0.5,
    marginBottom: vs(3),
  },

  resultValue: {
    color: colors.text,
    fontSize: ms(11),
    lineHeight: vs(17),
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },

  emptyOutput: {
    color: colors.warning,
    fontSize: ms(11),
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },

  stderrText: {
    color: "#D99BAF",
    fontSize: ms(10),
    lineHeight: vs(16),
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
});
