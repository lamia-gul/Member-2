import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { deleteHabit, markProgress } from '../../store/habitSlice';
import { router } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function MyGardenScreen() {
  const habits = useSelector((state: any) => state.habits?.habits || []);
  const dispatch = useDispatch();

  const handleWaterPlant = (habit: any) => {
    // 📅 Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];

    // 🛑 ONE-DAY LIMIT CHECK
    if (habit.lastWateredDate === today) {
      const msg = "Already watered today! 💧\nCome back tomorrow to keep growing.";
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert("Wait!", msg);
      }
      return; 
    }

    const currentStreak = habit.streak || 0;
    const duration = habit.duration || 1;

    if (currentStreak < duration) {
      // 👈 Sending the object {id, date} to the fixed markProgress
      dispatch(markProgress({ id: habit.id, date: today }));
    } else {
      const bloomedMsg = "Fully Bloomed! 🌸 This plant is already fully grown!";
      if (Platform.OS === 'web') {
        window.alert(bloomedMsg);
      } else {
        Alert.alert("Yay!", bloomedMsg);
      }
    }
  };

  const handleDelete = (id: string) => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm("Uproot Plant 🌱\n\nAre you sure you want to remove this?");
      if (confirmed) dispatch(deleteHabit(id));
    } else {
      Alert.alert("Uproot Plant", "Remove this from your garden?", [
        { text: "Cancel", style: "cancel" },
        { text: "Uproot", style: "destructive", onPress: () => dispatch(deleteHabit(id)) }
      ]);
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const streak = item.streak || 0;
    const duration = item.duration || 1;
    const isWateredToday = item.lastWateredDate === new Date().toISOString().split('T')[0];

    return (
      <View style={styles.card}>
        <View style={styles.cardInfo}>
          <Text style={styles.habitName}>
            {item.name} {streak >= duration ? '🌸' : '🌱'}
          </Text>
          <Text style={styles.habitDetails}>{streak} / {duration} days</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(streak / duration) * 100}%` }]} />
          </View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity 
            style={[styles.waterButton, isWateredToday && { opacity: 0.5 }]} 
            onPress={() => handleWaterPlant(item)}
          >
            <FontAwesome name="tint" size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
            <FontAwesome name="trash" size={20} color="#D32F2F" />
          </TouchableOpacity>
          {/* Optional: Add an Edit button here if you want! */}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {habits.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🪴</Text>
          <Text style={styles.emptyText}>Your garden is empty.</Text>
          <TouchableOpacity onPress={() => router.push('/add')}>
             <Text style={styles.emptySubText}>Tap the + button to plant a seed!</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => router.push('/add')}>
        <FontAwesome name="plus" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8F5E9' },
  listContainer: { padding: 20, paddingBottom: 100 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 15, flexDirection: 'row', elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
  cardInfo: { flex: 1, marginRight: 15 },
  habitName: { fontSize: 18, fontWeight: 'bold', color: '#2E7D32', marginBottom: 5 },
  habitDetails: { fontSize: 14, color: '#66BB6A', marginBottom: 10 },
  progressBar: { height: 8, backgroundColor: '#E8F5E9', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#4CAF50' },
  actions: { justifyContent: 'space-between', alignItems: 'center' },
  waterButton: { backgroundColor: '#42A5F5', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  deleteButton: { backgroundColor: '#FFCDD2', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  emptyEmoji: { fontSize: 60, marginBottom: 15 },
  emptyText: { fontSize: 20, fontWeight: 'bold', color: '#2E7D32', marginBottom: 5 },
  emptySubText: { fontSize: 16, color: '#66BB6A', textAlign: 'center' },
  fab: { position: 'absolute', bottom: 30, right: 30, backgroundColor: '#2E7D32', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 4 }
});