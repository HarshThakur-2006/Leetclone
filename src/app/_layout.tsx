import { useSession } from "@/hooks/use-session";
import { Stack } from "expo-router";

export default function RootLayout() {
  const { session, loading } = useSession();
  if (loading) return null;

  const isSignedIn = !!session; // convert session into boolean

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="problems/[id]" />
      </Stack.Protected>
    </Stack>
  );
}
