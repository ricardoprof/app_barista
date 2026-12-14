import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';

export default function RootLayout() {

  const [carregar, erro] = useFonts({
    Geometry_Pro: require("../../assets/fonts/GeometrySoftPro-Bold.otf"),
  });

  if (erro) {
    throw erro;
  }

  if (!carregar) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false, }} />
    </SafeAreaProvider>
  );
}
