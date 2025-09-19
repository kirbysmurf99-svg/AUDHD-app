import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Tasklists() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tasklists Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: 'orange' },
});
