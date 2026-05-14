import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="cadastro" />
      <Stack.Screen name="esqueciSenha" />
      <Stack.Screen name="home" />
      <Stack.Screen name="dashboard/cursos" />
    </Stack>
  );
}
