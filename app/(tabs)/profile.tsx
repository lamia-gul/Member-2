import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logoutUser } from '../../store/habitSlice';
import { auth } from '../../firebaseConfig';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, signOut } from 'firebase/auth';

export default function ProfileScreen() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch();
  
  // 👈 Fix: Look specifically into state.habits (matching your store name)
  const user = useSelector((state: any) => state.habits?.user);

  const handleAuth = async () => {
    // Basic validation
    if (!email || !password) {
      return Platform.OS === 'web' ? window.alert("Please fill in all fields.") : null;
    }

    try {
      if (isLoginMode) {
        // --- LOG IN ---
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const loggedInUser = userCredential.user;
        
        dispatch(loginUser({ 
          uid: loggedInUser.uid, 
          name: loggedInUser.displayName || 'Gardener', 
          email: loggedInUser.email 
        }));
      } else {
        // --- SIGN UP ---
        if (name.trim().length < 2) {
          return Platform.OS === 'web' ? window.alert("Please enter a name.") : null;
        }
        
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newUser = userCredential.user;
        
        // Update Firebase Profile Name
        await updateProfile(newUser, { displayName: name });
        
        dispatch(loginUser({ 
          uid: newUser.uid, 
          name: name, 
          email: newUser.email 
        }));
      }
      
      // Clear inputs after success
      setEmail(''); setPassword(''); setName('');
      
    } catch (error: any) {
      const message = "Error: " + error.message;
      Platform.OS === 'web' ? window.alert(message) : console.log(message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logoutUser());
    } catch (error: any) {
      const message = "Error logging out: " + error.message;
      Platform.OS === 'web' ? window.alert(message) : console.log(message);
    }
  };

  // 🟢 LOGGED IN VIEW
  if (user) {
    return (
      <View style={styles.container}>
        <Text style={styles.emoji}>👤</Text>
        <Text style={styles.title}>Hello, {user.name}!</Text>
        <Text style={styles.subtitle}>{user.email}</Text>
        
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#D32F2F', marginTop: 30, paddingHorizontal: 40 }]} 
          onPress={handleLogout}
        >
          <Text style={styles.buttonText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🔴 LOGGED OUT VIEW
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
      <View style={styles.centerContent}>
        <Text style={styles.emoji}>{isLoginMode ? '🚿' : '🌱'}</Text>
        <Text style={styles.title}>{isLoginMode ? 'Welcome Back' : 'Start Growing'}</Text>
        <Text style={styles.subtitle}>
          {isLoginMode ? 'Log in to tend to your garden.' : 'Create your new garden today.'}
        </Text>
        
        <View style={styles.form}>
          {!isLoginMode && (
            <>
              <Text style={styles.label}>Gardener Name</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. PlantLover99" 
                value={name} 
                onChangeText={setName} 
                placeholderTextColor="#C8E6C9" 
              />
            </>
          )}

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
          
          <TouchableOpacity style={styles.button} onPress={handleAuth}>
            <Text style={styles.buttonText}>{isLoginMode ? 'Log In' : 'Sign Up'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton} onPress={() => setIsLoginMode(!isLoginMode)}>
            <Text style={styles.linkText}>
              {isLoginMode ? 'New to the garden? ' : 'Already have a garden? '}
              <Text style={styles.boldGreen}>{isLoginMode ? 'Sign Up' : 'Log In'}</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8F5E9', padding: 30, justifyContent: 'center', alignItems: 'center' },
  scrollContainer: { flexGrow: 1, backgroundColor: '#E8F5E9', padding: 30, justifyContent: 'center' },
  centerContent: { flex: 1, justifyContent: 'center', paddingBottom: 40, marginTop: 40 },
  emoji: { fontSize: 70, textAlign: 'center', marginBottom: 10 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#2E7D32', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#66BB6A', textAlign: 'center', marginBottom: 30 },
  form: { backgroundColor: 'white', padding: 25, borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, marginHorizontal: 10 },
  label: { color: '#2E7D32', fontWeight: 'bold', marginBottom: 8, fontSize: 14 },
  input: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: '#C8E6C9', color: '#1B5E20', fontSize: 16 },
  button: { backgroundColor: '#2E7D32', padding: 18, borderRadius: 10, alignItems: 'center', marginTop: 10, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, elevation: 3 },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  linkButton: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#2E7D32', fontSize: 14 },
  boldGreen: { fontWeight: 'bold', color: '#1B5E20' }
});