import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import {Link} from 'expo-router';
import { MaterialCommunityIcons, FontAwesome, Ionicons } from '@expo/vector-icons';
import countries from '../json_files/countries.json';

const allRegions = ["Europe", "Asia", "Africa", "Oceania", "Americas", "Polar"];

function getRandomCountry() {
  let filtered = countries.filter(c => c.region && allRegions.includes(c.region));
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export default function QuizGame() {
  const [country, setCountry] = useState(getRandomCountry());
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState('');
  const [good, setGood] = useState(0);
  const [bad, setBad] = useState(0);

  const checkAnswer = () => {
    const answer = userInput.trim().toLowerCase();
    const solution = (country.region || '').toLowerCase();
    if (answer === solution) {
      setFeedback('Helyes!');
      setGood(good + 1);
    } else {
      setFeedback(`Helytelen! Helyes: ${country.region}`);
      setBad(bad + 1);
    }
    setTimeout(() => {
      setCountry(getRandomCountry());
      setUserInput('');
      setFeedback('');
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Melyik kontinensen található ez az ország?</Text>
      <Text style={styles.emoji}>{country.emoji}</Text>
      <Text style={styles.countryName}>{country.name}</Text>
      <TextInput
        style={styles.input}
        placeholder="Írd be: Europe, Asia, Africa, stb."
        value={userInput}
        onChangeText={setUserInput}
        autoCapitalize="none"
      />
      <Pressable style={styles.button} onPress={checkAnswer}>
        <Text style={styles.buttonText}>Ellenőrzés</Text>
      </Pressable>
      {feedback !== '' && <Text style={styles.feedback}>{feedback}</Text>}
      <View style={styles.counters}>
        <Text style={styles.good}>Helyes: {good}</Text>
        <Text style={styles.bad}>Helytelen: {bad}</Text>
      </View>
      <Text style={styles.help}>Lehetséges válaszok: Europe, Asia, Africa, Oceania, Americas, Polar</Text>
      <Link href="/" asChild>
        <Pressable style={styles.rowbutton}>
            <MaterialCommunityIcons name="arrow-left" size={25} color="black" />
            <Text  style={styles.link}>Vissza a kezdőoldalra</Text>
        </Pressable>
        </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 28, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#e3f6fc', 
},
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 16, 
    textAlign: 'center', 
},
  emoji: { 
    fontSize: 65, 
    marginBottom: 15,
 },
  countryName: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 18, 
},
  input: { 
    borderWidth: 2, 
    borderColor: '#1976d2', 
    borderRadius: 8, 
    padding: 10, 
    fontSize: 18,
    marginBottom: 16, 
    minWidth: 200, 
    textAlign: 'center', 
},
  button: { 
    backgroundColor: '#1976d2', 
    paddingVertical: 10, 
    paddingHorizontal: 32, 
    borderRadius: 8, 
    marginBottom: 12, 
},
  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16, 
},
  feedback: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 10, 
},
  counters: { 
    flexDirection: 'row', 
    gap: 18, 
    marginTop: 18, 
    marginBottom: 14, 
},
  good: { 
    color: 'green', 
    fontWeight: 'bold', 
    fontSize: 16, 
},
  bad: { 
    color: 'red', 
    fontWeight: 'bold', 
    fontSize: 16, 
},
  help: { 
    fontSize: 14, 
    color: '#333', 
    marginTop: 25, 
    textAlign: 'center', 
},
    link: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 14,
  },
  rowbutton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 12, 
    marginBottom: 10, 
    backgroundColor: '#333', 
    borderRadius: 8,        
    paddingHorizontal: 12,
  },
});
