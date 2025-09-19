import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const pages = [
  { name: 'Connect', href: '/connect' },
  { name: 'Entling Farm', href: '/entling-farm' },
  { name: 'Tasklists', href: '/tasklists' },
  { name: 'Wins', href: '/wins' },
  { name: 'Research', href: '/research' },
  { name: 'Hobbies', href: '/hobbies' },
  { name: 'Brainwaker', href: '/brainwaker' },
  { name: 'Reminders', href: '/reminders' },
] as const;

export default function DashboardScreen() {
  const router = useRouter();
  const [profileVisible, setProfileVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* 🔹 TOP SECTION: Header */}
      <View style={styles.header}>
        <Pressable onPress={() => console.log('Menu pressed')}>
          <Text style={styles.menu}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Dashboard</Text>

        <Pressable onPress={() => setProfileVisible(true)} style={styles.profileWrapper}>
          <Image
            source={{ uri: 'https://picsum.photos/200' }}
            style={styles.profileIcon}
          />
        </Pressable>
      </View>

      {/* 🔹 MIDDLE SECTION: Dashboard Cards */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.grid}>
          {pages.map((page) => (
            <Pressable
              key={page.name}
              style={({ pressed }) => [
                styles.card,
                { opacity: pressed ? 0.7 : 1 },
              ]}
              onPress={() => router.push(page.href)}
            >
              <Text style={styles.cardText}>{page.name}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* 🔹 BOTTOM NAVIGATION */}
      <View style={styles.navbar}>
        <Pressable onPress={() => router.push('/dashboard')}>
          <Text style={styles.navItem}>🏠</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/connect')}>
          <Text style={styles.navItem}>🔗</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/entling-farm')}>
          <Text style={styles.navItem}>🐣</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/research')}>
          <Text style={styles.navItem}>📖</Text>
        </Pressable>
      </View>

      {/* 🔹 MODAL: User Profile */}
      <Modal
        visible={profileVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setProfileVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Image
              source={{ uri: 'https://picsum.photos/200' }}
              style={styles.modalProfile}
            />
            <Text style={styles.modalName}>Naomi</Text>
            <Text style={styles.modalSubtitle}>Member since Jan 2025</Text>

            <Pressable
              style={styles.closeButton}
              onPress={() => setProfileVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#738678',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#738678',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  profileWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  menu: {
    fontSize: 28,
    color: 'white',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  card: {
    width: '48%',
    paddingVertical: 25,
    borderRadius: 16,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  cardText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20, // increased from 12 to 20
    backgroundColor: '#ffffffee',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  navItem: {
    fontSize: 22,
  },

  // 🔹 Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalProfile: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  modalName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#738678',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  closeText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
