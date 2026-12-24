import { NativeTabs } from "expo-router/native-tabs";
import { colors } from "@/theme/colors";
import { s, vs, ms } from "react-native-size-matters";

export default function TabLayout() {
  return (
    <NativeTabs
      tintColor={colors.primary}
      iconColor={colors.textMuted}
      backgroundColor={"#101013ea"}
      labelStyle={{
        default: {
          fontSize: ms(10),
          fontWeight: "700",
          color: colors.textMuted, // Unselected text color
        },
        selected: {
          fontSize: ms(10),
          fontWeight: "700",
          color: colors.primary, // Selected text color
        },
      }}
      rippleColor={colors.successBg}
      indicatorColor={colors.successBg}
      disableTransparentOnScrollEdge
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>

        <NativeTabs.Trigger.Icon
          sf={{
            default: "house",
            selected: "house.fill",
          }}
          md="home"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="problems">
        <NativeTabs.Trigger.Label>Problems</NativeTabs.Trigger.Label>

        <NativeTabs.Trigger.Icon sf="list.bullet" md="list" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>

        <NativeTabs.Trigger.Icon sf="person.fill" md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
