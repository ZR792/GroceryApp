import { Drawer } from 'expo-router/drawer';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function DrawerLayout() {
  const router = useRouter();

  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#FFCE00',
        drawerStyle: { backgroundColor: '#FFF', width: 280 },
      }}
    >
      <Drawer.Screen 
        name="(tabs)" 
        options={{ 
          drawerLabel: 'Home Dashboard',
          drawerIcon: ({ color }) => <MaterialCommunityIcons name="home" size={22} color={color} />
        }} 
      />
      <Drawer.Screen 
        name="terms" 
        options={{ 
          drawerLabel: 'Terms & Conditions',
          drawerIcon: ({ color }) => <MaterialCommunityIcons name="file-document-outline" size={22} color={color} />
        }} 
      />
      <Drawer.Screen 
        name="privacy" 
        options={{ 
          drawerLabel: 'Privacy Policy',
          drawerIcon: ({ color }) => <MaterialCommunityIcons name="shield-check-outline" size={22} color={color} />
        }} 
      />
    </Drawer>
    
  );
}