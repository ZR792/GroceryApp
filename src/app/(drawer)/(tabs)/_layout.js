import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';

const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity style={styles.customButtonContainer} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.customButton}>{children}</View>
  </TouchableOpacity>
);

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#000',
      tabBarInactiveTintColor: '#555',
      tabBarShowLabel: false,
      tabBarStyle: {
        position: 'absolute',
        backgroundColor: '#FFCE00',
        borderTopWidth: 0,
        height: Platform.OS === 'ios' ? 85 : 65,
        bottom: 0,
        elevation: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        paddingBottom: Platform.OS === 'ios' ? 25 : 8,
        paddingTop: 8,
      }
    }}>
      <Tabs.Screen name="index" options={{
        tabBarIcon: ({ color, focused }) => (
          <MaterialCommunityIcons name={focused ? "home" : "home-outline"} size={28} color={color} />
        ),
      }} />
      <Tabs.Screen name="notification" options={{
        tabBarIcon: ({ color, focused }) => (
          <MaterialCommunityIcons name={focused ? "bell" : "bell-outline"} size={26} color={color} />
        ),
      }} />
      <Tabs.Screen name="cart" options={{
        tabBarButton: (props) => (
          <CustomTabBarButton {...props}>
            <MaterialCommunityIcons name="cart" size={30} color="#FFF" />
          </CustomTabBarButton>
        ),
      }} />
      <Tabs.Screen name="chat" options={{
        tabBarIcon: ({ color, focused }) => (
          <MaterialCommunityIcons name={focused ? "chat-processing" : "chat-processing-outline"} size={26} color={color} />
        ),
      }} />
      <Tabs.Screen name="profile" options={{
        tabBarIcon: ({ color, focused }) => (
          <MaterialCommunityIcons name={focused ? "account" : "account-outline"} size={28} color={color} />
        ),
      }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  customButtonContainer: {
    top: -20,
    justifyContent: 'center',
    alignItems: 'center',
    width: 70,
  },
  customButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    borderWidth: 3,
    borderColor: '#FFCE00',
  }
});
