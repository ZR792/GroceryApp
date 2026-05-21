import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function DetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [address, setAddress] = useState("");
  const [tag, setTag] = useState("Home"); 
  const handleFinalize = () => {
    const compiledAddress = `${address || "Ilyas Manzil"}, ${params.area || "Clifton"}, Karachi`;
    router.replace({
      pathname: '/(drawer)/(tabs)',
      params: { finalAddress: compiledAddress }
    });
  };

  return (
    <View style={styles.sheetContainer}>
      <Text style={styles.sheetTitle}>Address Details</Text>
      
      <View style={styles.form}>
        <Text style={styles.fieldLabel}>Address *</Text>
        <TextInput 
          placeholder="Apartment Info, Floor, Building" 
          style={styles.textInput} 
          value={address}
          onChangeText={setAddress}
        />

        <Text style={styles.fieldLabel}>Area</Text>
        <TextInput value={params.area || "Clifton"} editable={false} style={[styles.textInput, styles.disabled]} />

        {/* Toggle Option buttons */}
        <View style={styles.tagRow}>
          <TouchableOpacity 
            style={[styles.tagBtn, tag === 'Home' && styles.activeTag]} 
            onPress={() => setTag('Home')}
          >
            <MaterialCommunityIcons name="home-outline" size={18} color={tag === 'Home' ? '#FFF' : '#000'} />
            <Text style={[styles.tagText, tag === 'Home' && styles.activeTagText]}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tagBtn, tag === 'Office' && styles.activeTag]} 
            onPress={() => setTag('Office')}
          >
            <MaterialCommunityIcons name="briefcase-outline" size={18} color={tag === 'Office' ? '#FFF' : '#000'} />
            <Text style={[styles.tagText, tag === 'Office' && styles.activeTagText]}>Office</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.continueBtn, address.length > 0 && styles.btnReady]} 
          onPress={handleFinalize}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheetContainer: { flex: 1, backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, marginTop: 100 },
  sheetTitle: { fontSize: 22, fontWeight: '800', marginBottom: 20 },
  form: { gap: 12 },
  fieldLabel: { fontSize: 14, fontWeight: '700', color: '#333' },
  textInput: { backgroundColor: '#F5F5F5', height: 50, borderRadius: 10, paddingHorizontal: 15, fontSize: 15, borderWidth: 1, borderColor: '#EAEAEA' },
  disabled: { color: '#888', backgroundColor: '#EFEFEF' },
  tagRow: { flexDirection: 'row', gap: 15, marginVertical: 10 },
  tagBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: '#DDD', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20 },
  activeTag: { backgroundColor: '#000', borderColor: '#000' },
  tagText: { fontWeight: '600' },
  activeTagText: { color: '#FFF' },
  continueBtn: { backgroundColor: '#E0E0E0', height: 54, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  btnReady: { backgroundColor: '#FFCE00' },
  continueText: { fontWeight: '700', fontSize: 16, color: '#000' }
});