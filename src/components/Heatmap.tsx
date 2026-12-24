import React, { useRef, useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";

type DayData = {
  date: string;
  count: number;
};

type MonthBlock = {
  key: string;
  label: string;
  weeks: (DayData | null)[][];
};

const COLORS = ["#202023", "#414D2C", "#667D3C", "#91B54E", "#C5F477"];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const CELL = 12;
const CELL_GAP = 3;
const MONTH_GAP = 9;
const LABEL_HEIGHT = 14;
const LABEL_SPACING = 6;

// TEMP: thresholds for testing, replace with your logic
const getLevel = (count: number) => {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
};

// Builds the calendar dates (last 12 months) with random test counts
export const generateYearData = (): DayData[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const data: DayData[] = [];

  for (
    const date = new Date(today.getFullYear(), today.getMonth() - 11, 1);
    date <= today;
    date.setDate(date.getDate() + 1)
  ) {
    data.push({
      date: [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-"),
      count: Math.floor(Math.random() * 12), // TEMP: random test data
    });
  }

  return data;
};

// Splits days into month blocks, each with its own Sunday -> Saturday columns
const groupByMonth = (data: DayData[]): MonthBlock[] => {
  const months = new Map<string, DayData[]>();

  data.forEach((day) => {
    const key = day.date.slice(0, 7);
    if (!months.has(key)) months.set(key, []);
    months.get(key)!.push(day);
  });

  return Array.from(months, ([key, days]) => {
    // Empty slots so the first day lands on the correct weekday row
    const offset = new Date(`${days[0].date}T00:00:00`).getDay();
    const slots: (DayData | null)[] = [...Array(offset).fill(null), ...days];

    const weeks: (DayData | null)[][] = [];
    for (let i = 0; i < slots.length; i += 7) {
      weeks.push(slots.slice(i, i + 7));
    }

    return { key, label: MONTHS[Number(key.slice(5)) - 1], weeks };
  });
};

export default function Heatmap({ data }: { data: DayData[] }) {
  const [selected, setSelected] = useState<DayData | null>(null);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const months = groupByMonth(data);

  return (
    <View style={styles.container}>
      <Text style={styles.tooltip}>
        {selected
          ? `${selected.count} contributions on ${selected.date}`
          : "Tap any square to see activity"}
      </Text>

      <View style={styles.gridWrapper}>
        {/* Weekday labels: one slot per row so they line up exactly */}
        <View style={styles.dayLabels}>
          {["", "Mon", "", "Wed", "", "Fri", ""].map((label, index) => (
            <View key={index} style={styles.daySlot}>
              <Text style={styles.dayText}>{label}</Text>
            </View>
          ))}
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          // Start at the current month
          onContentSizeChange={() =>
            scrollRef.current?.scrollToEnd({ animated: false })
          }
        >
          <View style={styles.months}>
            {months.map((month) => (
              <View key={month.key} style={styles.month}>
                <Text style={styles.monthLabel}>{month.label}</Text>

                <View style={styles.columns}>
                  {month.weeks.map((week, wIdx) => (
                    <View key={wIdx} style={styles.column}>
                      {week.map((day, dIdx) =>
                        day ? (
                          <Pressable
                            key={day.date}
                            onPress={() => setSelected(day)}
                            style={[
                              styles.cell,
                              { backgroundColor: COLORS[getLevel(day.count)] },
                              selected?.date === day.date &&
                                styles.selectedCell,
                            ]}
                          />
                        ) : (
                          <View
                            key={`empty-${dIdx}`}
                            style={styles.emptyCell}
                          />
                        ),
                      )}
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 16 },
  tooltip: {
    fontSize: 12,
    color: "#A1A1AA",
    marginBottom: 10,
    height: 18,
  },
  gridWrapper: { flexDirection: "row", alignItems: "flex-start" },

  dayLabels: {
    marginTop: LABEL_HEIGHT + LABEL_SPACING,
    marginRight: 6,
    gap: CELL_GAP,
  },
  daySlot: { height: CELL, justifyContent: "center" },
  dayText: {
    fontSize: 9,
    lineHeight: CELL,
    color: "#A1A1AA",
  },

  months: { flexDirection: "row", gap: MONTH_GAP },
  // minWidth keeps the label readable when a month has only one column
  month: { alignItems: "center", minWidth: 22 },
  monthLabel: {
    height: LABEL_HEIGHT,
    lineHeight: LABEL_HEIGHT,
    marginBottom: LABEL_SPACING,
    textAlign: "center",
    color: "#A1A1AA",
    fontSize: 10,
    fontWeight: "600",
  },

  columns: { flexDirection: "row", gap: CELL_GAP },
  column: { gap: CELL_GAP },
  cell: {
    width: CELL,
    height: CELL,
    borderRadius: 2,
  },
  emptyCell: { width: CELL, height: CELL },
  selectedCell: {
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
});
