import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Platform, StatusBar, Alert
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useFocusEffect } from 'expo-router';

const MENU_ITEMS = [
  { icon: 'shopping-outline', label: 'My Orders', sub: 'Track and manage orders' },
  { icon: 'map-marker-outline', label: 'Saved Addresses', sub: 'Manage delivery locations' },
  { icon: 'credit-card-outline', label: 'Payment Methods', sub: 'Cards, JazzCash, Easypaisa' },
  { icon: 'bell-outline', label: 'Notifications', sub: 'Deals, delivery updates' },
  { icon: 'shield-check-outline', label: 'Privacy & Security', sub: 'Manage your data' },
  { icon: 'help-circle-outline', label: 'Help & Support', sub: 'FAQs and live chat' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userJoined, setUserJoined] = useState('');
  const [orderCount, setOrderCount] = useState(0);
  const [totalSavings, setTotalSavings] = useState(0);

  const loadUserData = async () => {
    try {
      const [name, email, joined, orders, savings] = await Promise.all([
        AsyncStorage.getItem('user_name'),
        AsyncStorage.getItem('user_email'),
        AsyncStorage.getItem('user_joined'),
        AsyncStorage.getItem('order_count'),
        AsyncStorage.getItem('total_savings'),
      ]);
      if (name) setUserName(name);
      if (email) setUserEmail(email);
      setUserJoined(joined || new Date().toLocaleDateString('en-PK', { month: 'long', year: 'numeric' }));
      setOrderCount(parseInt(orders) || 0);
      setTotalSavings(parseInt(savings) || 0);
    } catch (e) {}
  };

  // Reload every time profile tab is focused — picks up new orders
  useFocusEffect(useCallback(() => { loadUserData(); }, []));

  const getInitials = (name) => {
    if (!name) return '?';
    return name.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout', style: 'destructive', onPress: async () => {
          await AsyncStorage.clear();
          router.replace('/(auth)/login');
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Avatar + Info */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>{getInitials(userName)}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userName || 'Guest User'}</Text>
            <Text style={styles.profileEmail}>{userEmail || 'No email set'}</Text>
            <Text style={styles.profileJoined}>Member since {userJoined}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <MaterialCommunityIcons name="pencil-outline" size={18} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Live Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{orderCount}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{orderCount * 3}</Text>
            <Text style={styles.statLabel}>Items Bought</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { fontSize: 15 }]}>Rs {totalSavings}</Text>
            <Text style={styles.statLabel}>Total Saved</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.menuRow, idx < MENU_ITEMS.length - 1 && styles.menuRowBorder]}
              activeOpacity={0.7}
            >
              <View style={styles.menuIconWrap}>
                <MaterialCommunityIcons name={item.icon} size={22} color="#000" />
              </View>
              <View style={styles.menuTextBlock}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              {item.label === 'My Orders' && orderCount > 0 && (
                <View style={styles.orderBadge}>
                  <Text style={styles.orderBadgeText}>{orderCount}</Text>
                </View>
              )}
              <MaterialCommunityIcons name="chevron-right" size={20} color="#CCC" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <MaterialCommunityIcons name="logout" size={20} color="#E74C3C" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9F9' },
  header: {
    backgroundColor: '#FFCE00',
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
    paddingBottom: 16, paddingHorizontal: 20,
  },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#000' },
  scrollContent: { padding: 16, paddingBottom: Platform.OS === 'ios' ? 120 : 100 },

  profileCard: {
    backgroundColor: '#FFF', borderRadius: 20, padding: 16,
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  avatarCircle: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: '#FFCE00', justifyContent: 'center', alignItems: 'center',
  },
  avatarInitials: { fontSize: 24, fontWeight: '900', color: '#000' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 18, fontWeight: '900', color: '#000' },
  profileEmail: { fontSize: 13, color: '#666', marginTop: 2, fontWeight: '500' },
  profileJoined: { fontSize: 11, color: '#999', marginTop: 3 },
  editBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#F2F4F4', justifyContent: 'center', alignItems: 'center',
  },

  statsRow: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around',
    borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 14,
  },
  statItem: { alignItems: 'center', flex: 1 },
  statNumber: { fontSize: 20, fontWeight: '900', color: '#000' },
  statLabel: { fontSize: 11, color: '#888', marginTop: 2, fontWeight: '600' },
  statDivider: { width: 1, height: 36, backgroundColor: '#EAEAEA' },

  menuCard: {
    backgroundColor: '#FFF', borderRadius: 16,
    borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 14,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14, gap: 14,
  },
  menuRowBorder: { borderBottomWidth: 1, borderColor: '#F2F3F4' },
  menuIconWrap: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: '#FFF9E6', justifyContent: 'center', alignItems: 'center',
  },
  menuTextBlock: { flex: 1 },
  menuLabel: { fontSize: 14, fontWeight: '800', color: '#000' },
  menuSub: { fontSize: 12, color: '#999', marginTop: 1 },
  orderBadge: {
    backgroundColor: '#FFCE00', borderRadius: 10,
    paddingHorizontal: 7, paddingVertical: 2, marginRight: 4,
  },
  orderBadgeText: { fontSize: 11, fontWeight: '900', color: '#000' },

  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: '#FFF', borderRadius: 14, padding: 16,
    borderWidth: 1.5, borderColor: '#FADBD8',
  },
  logoutText: { fontSize: 15, fontWeight: '800', color: '#E74C3C' },
});
