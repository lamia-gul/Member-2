import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { loginUser } from '../store/habitSlice';
import { router } from 'expo-router';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = async () => {
    if (!email || !password) {
      window.alert("Please enter both email and password.");
      return;
    }
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      dispatch(loginUser({ 
        uid: user.uid, 
        name: user.displayName || 'Gardener', 
        email: user.email 
      }));
      
      router.replace('/(tabs)');
    } catch (error: any) {
      window.alert("Login Error: " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
      
      {/* 🌿 Central Illustrative Section (New Emoji) */}
      <View style={styles.centerContent}>
        <Text style={styles.emoji}>🚿</Text>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Log in to tend to your garden.</Text>
        
        {/* ⚪ The New Form Card (Identical to signup) */}
        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput 
            style={styles.input} 
            placeholder="leafy@garden.com" 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none"
            keyboardType="email-address"
            placeholderTextColor="#C8E6C9"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Your password" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
            placeholderTextColor="#C8E6C9"
          />
          
          {/* 🟢 Improved Main Button */}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Log In</Text>
          </TouchableOpacity>

          {/* 🔗 Secondary Link Styling */}
          <TouchableOpacity style={styles.linkButton} onPress={() => router.replace('/signup')}>
            <Text style={styles.linkText}>New to the garden? <Text style={styles.boldGreen}>Sign Up</Text></Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

// These styles are almost entirely reused from the signup page 
// for maximum visual consistency.
const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, backgroundColor: '#E8F5E9', padding: 30, justifyContent: 'center' },
  centerContent: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  emoji: { fontSize: 70, textAlign: 'center', marginBottom: 10 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#2E7D32', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#66BB6A', textAlign: 'center', marginBottom: 30 },
  form: { 
    backgroundColor: 'white', 
    padding: 25, 
    borderRadius: 20, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 10,
    elevation: 5,
    marginHorizontal: 10
  },
  label: { color: '#2E7D32', fontWeight: 'bold', marginBottom: 8, fontSize: 14 },
  input: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#C8E6C9', 
    color: '#1B5E20',
    fontSize: 16
  },
  button: { 
    backgroundColor: '#2E7D32', 
    padding: 18, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginTop: 10,
    shadowColor: '#000', 
    shadowOpacity: 0.2, 
    shadowRadius: 4, 
    elevation: 3 
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  linkButton: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#2E7D32', fontSize: 14 },
  boldGreen: { fontWeight: 'bold', color: '#1B5E20' }
});