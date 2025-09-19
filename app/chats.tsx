// chats.tsx
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Chats = () => {
  const navigation = useNavigation<any>();

  // Example chat data
  const chats = [
    { id: '1', name: 'Alex', lastMessage: 'Hey, how are you?' },
    { id: '2', name: 'Sam', lastMessage: 'Do you like music?' },
    { id: '3', name: 'Jamie', lastMessage: 'Let’s meet soon!' },
  ];

  const renderChat = ({ item }: any) => (
    <TouchableOpacity style={styles.chatItem}>
      <Text style={styles.chatName}>{item.name}</Text>
      <Text style={styles.chatMessage}>{item.lastMessage}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Chats</Text>

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={renderChat}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <View style={styles.navbar}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Connect')}>
          <Text style={styles.navText}>Connect</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}>Chats</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Chats;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#738678',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  chatItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  chatName: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  chatMessage: {
    fontSize: 14,
    color: '#333',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#607060',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    padding: 10,
  },
  navText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
