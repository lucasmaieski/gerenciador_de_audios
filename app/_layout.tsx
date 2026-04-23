import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* O screenOptions={{ headerShown: false }} esconde aquela barra de título no topo */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}