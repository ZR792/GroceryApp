import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { CartProvider } from '../context/CartContext'; 

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(drawer)" />
          <Stack.Screen name="cart" options={{ presentation: 'modal' }} /> 
          <Stack.Screen name="location/map" options={{ presentation: 'modal' }} />
          <Stack.Screen name="location/details" options={{ presentation: 'containedModal' }} />
        </Stack>
      </CartProvider>
    </GestureHandlerRootView>
  );
}