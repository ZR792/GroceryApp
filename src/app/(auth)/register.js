import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen() {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);
  const [secureText, setSecureText] = useState(true);
  const [secureConfirmText, setSecureConfirmText] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = async () => {
    if (!fullName.trim()) return Alert.alert('Error', 'Please enter your full name');
    if (!email.trim()) return Alert.alert('Error', 'Please enter your email');
    if (!password) return Alert.alert('Error', 'Please enter a password');
    if (password !== confirmPassword) return Alert.alert('Error', 'Passwords do not match');
    if (!agreed) return Alert.alert('Error', 'Please agree to Terms & Conditions');

    try {
      await AsyncStorage.setItem('user_name', fullName.trim());
      await AsyncStorage.setItem('user_email', email.trim().toLowerCase());
      await AsyncStorage.setItem('user_joined', new Date().toLocaleDateString('en-PK', { month: 'long', year: 'numeric' }));
      router.replace('/(tabs)');
    } catch (e) {
      Alert.alert('Error', 'Could not save user data. Please try again.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>Fill the details and create your new account</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry={secureText}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setSecureText(!secureText)}>
            <MaterialCommunityIcons name={secureText ? "eye-off-outline" : "eye-outline"} size={20} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#999"
            secureTextEntry={secureConfirmText}
            style={styles.input}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity onPress={() => setSecureConfirmText(!secureConfirmText)}>
            <MaterialCommunityIcons name={secureConfirmText ? "eye-off-outline" : "eye-outline"} size={20} color="#666" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.checkboxContainer} activeOpacity={0.7} onPress={() => setAgreed(!agreed)}>
          <MaterialCommunityIcons
            name={agreed ? "checkbox-marked" : "checkbox-blank-outline"}
            size={22}
            color={agreed ? "#000000" : "#666"}
          />
          <Text style={styles.checkboxText}>I have read and agree to the <Text style={styles.boldLink}>Terms & Conditions</Text></Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.mainButton} activeOpacity={0.9} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <Text style={styles.dividerText}>or Sign up with</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}><FontAwesome name="facebook" size={24} color="#1877F2" /></TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}><FontAwesome name="google" size={24} color="#EA4335" /></TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}><FontAwesome name="apple" size={24} color="#000000" /></TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.footerLink} onPress={() => router.push('/(auth)/login')}>
          <Text style={styles.footerText}>Already have an account? <Text style={styles.inlineLink}>Sign In</Text></Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#FFFFFF', padding: 24, justifyContent: 'center' },
  header: { marginBottom: 35, alignItems: 'center' },
  title: { fontSize: 30, fontWeight: 'bold', color: '#000000' },
  subtitle: { fontSize: 14, color: '#777', marginTop: 6, textAlign: 'center' },
  form: { width: '100%' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 14, paddingHorizontal: 16, height: 56, marginBottom: 16, borderWidth: 1, borderColor: '#ECEEEF' },
  input: { flex: 1, color: '#000000', fontSize: 15 },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  checkboxText: { marginLeft: 10, color: '#555', fontSize: 14 },
  boldLink: { fontWeight: '600', color: '#000000', textDecorationLine: 'underline' },
  mainButton: { backgroundColor: '#FFCE00', height: 56, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 24, shadowColor: '#FFCE00', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6, elevation: 4 },
  buttonText: { fontSize: 16, fontWeight: '700', color: '#000000' },
  dividerText: { textAlign: 'center', color: '#888', marginVertical: 20, fontSize: 14 },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 24, marginBottom: 25 },
  socialBtn: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#EAEAEA', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  footerLink: { alignItems: 'center', marginTop: 10 },
  footerText: { color: '#666', fontSize: 14 },
  inlineLink: { color: '#FFCE00', fontWeight: 'bold' }
});
