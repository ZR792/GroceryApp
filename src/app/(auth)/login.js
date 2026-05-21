import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const router = useRouter();
  const [secureText, setSecureText] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email.trim()) return Alert.alert('Error', 'Please enter your email');
    if (!password) return Alert.alert('Error', 'Please enter your password');

    try {
      // Save login email so profile can show it
      await AsyncStorage.setItem('user_email', email.trim().toLowerCase());
      // Extract name from email if no name stored yet
      const existingName = await AsyncStorage.getItem('user_name');
      if (!existingName) {
        const nameFromEmail = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        await AsyncStorage.setItem('user_name', nameFromEmail);
      }
      router.replace('/(tabs)');
    } catch (e) {
      router.replace('/(tabs)');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to instantly access your shop account</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Email Address"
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

        <TouchableOpacity style={styles.mainButton} activeOpacity={0.9} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.dividerText}>or Connect using</Text>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome name="facebook" size={24} color="#1877F2" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome name="google" size={24} color="#EA4335" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.footerLink} onPress={() => router.push('/(auth)/register')}>
          <Text style={styles.footerText}>New to Groshop? <Text style={styles.inlineLink}>Create Account</Text></Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', padding: 24, justifyContent: 'center' },
  header: { marginBottom: 35, alignItems: 'center' },
  title: { fontSize: 30, fontWeight: 'bold', color: '#000000' },
  subtitle: { fontSize: 14, color: '#777', marginTop: 6, textAlign: 'center' },
  form: { width: '100%' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 14, paddingHorizontal: 16, height: 56, marginBottom: 16, borderWidth: 1, borderColor: '#ECEEEF' },
  input: { flex: 1, color: '#000000', fontSize: 15 },
  mainButton: { backgroundColor: '#FFCE00', height: 56, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 15, shadowColor: '#FFCE00', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6, elevation: 4 },
  buttonText: { fontSize: 16, fontWeight: '700', color: '#000000' },
  dividerText: { textAlign: 'center', color: '#888', marginVertical: 25, fontSize: 14 },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 24, marginBottom: 30 },
  socialBtn: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#EAEAEA' },
  footerLink: { alignItems: 'center' },
  footerText: { color: '#666', fontSize: 14 },
  inlineLink: { color: '#FFCE00', fontWeight: 'bold' }
});
