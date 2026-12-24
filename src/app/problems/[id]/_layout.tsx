import React from "react";
import { Stack } from "expo-router";
import { colors } from "@/theme/colors";

const ProblemIdLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { flex: 1, backgroundColor: colors.background },
        animation: "slide_from_right",
      }}
    />
  );
};

export default ProblemIdLayout;
