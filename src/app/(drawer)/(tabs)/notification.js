import React, { useContext } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, StatusBar
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CartContext } from '../../../context/CartContext';

const ICON_MAP = {
  add:    { icon: 'cart-plus',        color: '#2ECC71', bg: '#EAFAF1' },
  remove: { icon: 'cart-remove',      color: '#E74C3C', bg: '#FDEDEC' },
  order:  { icon: 'check-circle',     color: '#3498DB', bg: '#EBF5FB' },
  promo:  { icon: 'tag-outline',      color: '#F39C12', bg: '#FEF9E7' },
  default:{ icon: 'bell-outline',     color: '#888',    bg: '#F2F4F4' },
};

function timeAgo(date) {
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

const STATIC_NOTIFICATIONS = [
  { id: 'static1', msg: '🎉 Welcome to Groshop! Enjoy free delivery on your first order.', type: 'promo', time: new Date(Date.now() - 86400000) },
  { id: 'static2', msg: '🔥 Flash Sale! Up to 20% off on Fruits & Vegetables today only.', type: 'promo', time: new Date(Date.now() - 3600000 * 2) },
  { id: 'static3', msg: '📦 Free delivery on all orders above Rs 1,000!', type: 'promo', time: new Date(Date.now() - 3600000 * 5) },
];

export default function NotificationScreen() {
  const { notifications } = useContext(CartContext);
  const allNotifications = [...notifications, ...STATIC_NOTIFICATIONS];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        {allNotifications.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{allNotifications.length}</Text>
          </View>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {allNotifications.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="bell-sleep-outline" size={64} color="#CCC" />
            <Text style={styles.emptyTitle}>No notifications yet</Text>
            <Text style={styles.emptySubtext}>Add items to your cart to see updates here</Text>
          </View>
        ) : (
          allNotifications.map((notif) => {
            const style = ICON_MAP[notif.type] || ICON_MAP.default;
            return (
              <TouchableOpacity key={notif.id} style={styles.notifCard} activeOpacity={0.8}>
                <View style={[styles.iconWrap, { backgroundColor: style.bg }]}>
                  <MaterialCommunityIcons name={style.icon} size={22} color={style.color} />
                </View>
                <View style={styles.notifContent}>
                  <Text style={styles.notifMsg}>{notif.msg}</Text>
                  <Text style={styles.notifTime}>{timeAgo(notif.time)}</Text>
                </View>
              </TouchableOpacity>
            );
          })
        )}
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
    flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#000' },
  badge: {
    backgroundColor: '#E74C3C', borderRadius: 12,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  badgeText: { color: '#FFF', fontSize: 12, fontWeight: '900' },
  scrollContent: { padding: 16, paddingBottom: 100 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#555' },
  emptySubtext: { fontSize: 13, color: '#999', textAlign: 'center' },
  notifCard: {
    flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 16,
    padding: 14, marginBottom: 10, gap: 12, alignItems: 'flex-start',
    borderWidth: 1, borderColor: '#EAEAEA',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  iconWrap: {
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
  },
  notifContent: { flex: 1 },
  notifMsg: { fontSize: 14, fontWeight: '700', color: '#2C3E50', lineHeight: 20 },
  notifTime: { fontSize: 12, color: '#999', marginTop: 4, fontWeight: '600' },
});
