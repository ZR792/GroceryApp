import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TermsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />
      
      {/* Premium Yellow Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>6. Promotions, Offers & Communication</Text>
        <Text style={styles.bodyText}>
          6.1 By registering, User consents to receive promotional content via SMS, email, WhatsApp, push notifications and phone calls.
        </Text>
        <Text style={styles.bodyText}>
          6.2 Promotional codes, vouchers and offers are non-transferable, non-refundable and subject to specific terms of usage, including validity periods and minimum order amounts.
        </Text>
        <Text style={styles.bodyText}>
          6.3 Groshop reserves the right to:{"\n"}
          • Cancel or amend offers at any time;{"\n"}
          • Withhold promotional benefits in case of misuse or abuse;{"\n"}
          • Reclaim benefits in case of violation of offer terms.
        </Text>
        <Text style={styles.bodyText}>
          6.4 Groshop may suspend or revoke a promotion in cases of abuse (multi-accounting, resale of codes, fraud), acting reasonably and in accordance with law.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>7. Data Collection & Privacy</Text>
        <Text style={styles.bodyText}>
          7.1 The User hereby grants Groshop free, informed and explicit consent to collect, process, use, retain and disclose their personal data - including, without limitation, registration information, location data and purchase history to third parties for legitimate purposes. Such processing shall be carried out in accordance with prevailing data protection laws and Groshop’s Privacy Policy.
        </Text>
        <Text style={styles.bodyText}>
          7.2 Such data may be used for:{"\n"}
          • Service delivery;{"\n"}
          • Fraud detection;{"\n"}
          • Marketing activities;{"\n"}
          • Legal compliance;{"\n"}
          • Sharing with third-party service providers under data protection protocols.
        </Text>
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
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#000', marginBottom: 12, marginTop: 10 },
  bodyText: { fontSize: 14, color: '#444', lineHeight: 22, marginBottom: 15, textAlign: 'justify' },
  divider: { height: 1, backgroundColor: '#EAEAEA', marginVertical: 15 }
});