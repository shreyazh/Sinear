import { Stack } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';

export default function ModalsLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        presentation: 'modal',
      }}>
      <Stack.Screen name="settings" />
      <Stack.Screen name="user-profile" />
      <Stack.Screen name="chat-detail" />
      <Stack.Screen name="book-service" />
    </Stack>
  );
}