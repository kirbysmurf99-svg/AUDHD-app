import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to My App 🎉</Text>
      <Link href="/dashboard" asChild>
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Start</Text>
      </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f4f4' },
  title: { fontSize: 22, fontWeight: 'bold', color: 'royalblue', marginBottom: 20 },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'royalblue',
    color: 'white',
    borderRadius: 5,
  },
  buttonText: { 
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
  },
});
