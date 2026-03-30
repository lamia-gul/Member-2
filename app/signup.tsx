import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { loginUser } from '../store/habitSlice';
import { router } from 'expo-router';
import { auth } from '../firebaseConfig';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleSignup = async () => {
    if (name.trim().length < 2) {
      window.alert("Please enter a name for your gardener profile.");
      return;
    }
    if (!email || !password) {
      window.alert("Please enter an email and password.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Save their display name to Firebase
      await updateProfile(user, { displayName: name });
      
      dispatch(loginUser({ 
        uid: user.uid, 
        name: name, 
        email: user.email 
      }));
      
      router.replace('/(tabs)');
    } catch (error: any) {
      window.alert("Signup Error: " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
      
      {/* 🌿 Central Illustrative Section */}
      <View style={styles.centerContent}>
        <Text style={styles.emoji}>🌱</Text>
        <Text style={styles.title}>Start Growing</Text>
        <Text style={styles.subtitle}>Create your new garden today.</Text>
        
        {/* ⚪ The New Form Card */}
        <View style={styles.form}>
          
          <Text style={styles.label}>Gardener Name</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. PlantLover99" 
            value={name} 
            onChangeText={setName} 
            placeholderTextColor="#C8E6C9"
          />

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
            placeholder="Min. 6 characters" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
            placeholderTextColor="#C8E6C9"
          />
          
          {/* 🟢 Improved Main Button */}
          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* 🔗 Secondary Link Styling */}
          <TouchableOpacity style={styles.linkButton} onPress={() => router.replace('/login')}>
            <Text style={styles.linkText}>Already have a garden? <Text style={styles.boldGreen}>Log In</Text></Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Main container (Light Green Background)
  scrollContainer: { flexGrow: 1, backgroundColor: '#E8F5E9', padding: 30, justifyContent: 'center' },
  centerContent: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  
  // 🌿 Title Styling
  emoji: { fontSize: 70, textAlign: 'center', marginBottom: 10 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#2E7D32', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#66BB6A', textAlign: 'center', marginBottom: 30 },
  
  // ⚪ Form Card styling (Rounded, shadowed white card)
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
  
  // 🌿 Form element styling
  label: { color: '#2E7D32', fontWeight: 'bold', marginBottom: 8, fontSize: 14 },
  input: { 
    backgroundColor: 'white', // Pure white inside
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#C8E6C9', // Light green border
    color: '#1B5E20',
    fontSize: 16
  },
  
  // 🟢 Button styling (Deep Green Gradient)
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
  
  // 🔗 Secondary link styling
  linkButton: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#2E7D32', fontSize: 14 },
  boldGreen: { fontWeight: 'bold', color: '#1B5E20' }
});