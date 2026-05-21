import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function PrivacyScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
      
      {/* Premium Yellow Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.introText}>
          We do not sell or rent your data. We may share your data in limited circumstances:
        </Text>

        <Text style={styles.sectionTitle}>6.1 With Trusted Partners and Service Providers</Text>
        <Text style={styles.bodyText}>
          • Delivery partners{"\n"}
          • Payment gateways{"\n"}
          • Marketing platforms (e.g., SMS, WhatsApp API){"\n"}
          • IT infrastructure providers (e.g., cloud storage){"\n"}
          • Providers of mobile apps, from which you can place an order on the Platform
        </Text>
        <Text style={styles.bodyText}>
          All third parties are bound by confidentiality, data protection and non-disclosure agreements.
        </Text>

        <Text style={styles.sectionTitle}>6.2 For Legal or Compliance Reasons</Text>
        <Text style={styles.bodyText}>
          • Law enforcement or court orders{"\n"}
          • Tax authorities or regulators if required by law{"\n"}
          • To enforce our Terms & Conditions or investigate fraud
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>7. Data Retention</Text>
        <Text style={styles.bodyText}>
          We retain your personal data for as long as necessary to fulfill the purposes for which it was collected, including but not limited to the following circumstances:
        </Text>
        <Text style={styles.bodyText}>
          • You maintain an active account with Groshop and have not submitted a written request for the deletion of your personal information;{"\n"}
          • Retention is necessary to process transactions, fulfill orders, or provide customer support services;{"\n"}
          • Retention is required to comply with applicable legal, regulatory, tax, accounting, or compliance obligations or to protect our legal interests.
        </Text>
        <Text style={styles.bodyText}>
          Upon the expiration of these retention periods, or upon receipt and verification of a valid deletion request (subject to applicable legal exceptions), your personal data will be securely deleted or anonymized.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>8. Contact Us</Text>
        <Text style={styles.bodyText}>
          For inquiries, complaints, or to exercise your legal rights, contact:
        </Text>
        
        <View style={styles.contactCard}>
          <MaterialCommunityIcons name="email-outline" size={20} color="#000" />
          <Text style={styles.contactEmail}>support@Groshop.com</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { height: 100, backgroundColor: '#FFCE00', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 40 },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#000000' },
  placeholder: { width: 40 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  introText: { fontSize: 15, fontWeight: '700', color: '#222', marginBottom: 15, lineHeight: 22 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#000', marginBottom: 10, marginTop: 10 },
  bodyText: { fontSize: 14, color: '#444', lineHeight: 22, marginBottom: 15, textAlign: 'justify' },
  divider: { height: 1, backgroundColor: '#EAEAEA', marginVertical: 15 },
  contactCard: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#F9F9F9', padding: 15, borderRadius: 12, marginTop: 5, borderWidth: 1, borderColor: '#ECEEEF' },
  contactEmail: { fontSize: 15, fontWeight: '700', color: '#000' }
});