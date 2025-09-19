// connect.tsx
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Connect = () => {
  const navigation = useNavigation<any>();
  const [interest, setInterest] = useState('');
  const [matched, setMatched] = useState(false);
  const [matchedName, setMatchedName] = useState('');
  const [sharedInterest, setSharedInterest] = useState('');

  const handleInsertInterest = () => {
    if (interest.trim() !== '') {
      // Simulate matching
      setMatched(true);
      setMatchedName('Alex'); // example matched user
      setSharedInterest(interest);
    }
  };

  const handleStartChatting = () => {
    navigation.navigate('Chats');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerSmall}>no swiping, just meaningful matches</Text>
        <Text style={styles.headerLarge}>Auding together</Text>
      </View>

      <View style={styles.illustration}>
        <Image
          source={{ uri: 'https://imgur.com/e0h7vMX.png' }} // placeholder
          style={{ width: 200, height: 200 }}
        />
      </View>

      <View style={styles.middle}>
        {!matched ? (
          <>
            <Text style={styles.infoText}>
              We will match you to a person with the same interest, please first insert your interest
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Your interest"
              value={interest}
              onChangeText={setInterest}
            />
            <TouchableOpacity style={styles.button} onPress={handleInsertInterest}>
              <Text style={styles.buttonText}>Insert Interests</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.infoText}>
              Matched with {matchedName}, shared interests: {sharedInterest}
            </Text>
            <TouchableOpacity style={styles.button} onPress={handleStartChatting}>
              <Text style={styles.buttonText}>Start Chatting</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.navbar}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}>Connect</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Connect;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#738678',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerSmall: {
    fontSize: 14,
    color: 'white',
    marginBottom: 5,
  },
  headerLarge: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
  },
  illustration: {
    alignItems: 'center',
    marginBottom: 30,
  },
  middle: {
    alignItems: 'center',
  },
  infoText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },
  input: {
    backgroundColor: 'white',
    width: '80%',
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#d4b483',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#607060',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  navItem: {
    padding: 10,
  },
  navText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
