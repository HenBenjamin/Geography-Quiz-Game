import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, Pressable } from 'react-native';
import {Link} from 'expo-router';
import { MaterialCommunityIcons, FontAwesome, Ionicons } from '@expo/vector-icons';
import countries from '../json_files/countries.json';

export default function App() {
  const [input, setInput] = useState('');   //itt taroljuk mit ir be a felhasznalo
  const [result, setResult] = useState(null);   //orszag adatai

  // Keresés név vagy ID alapján
  const handleSearch = (text) => {
    setInput(text);

    // ID szerinti keresés, ha szám
    if (/^\d+$/.test(text.trim())) {
      const found = countries.find(c => c.id === Number(text.trim()));
      setResult(found || null);
    } else {
      // Név szerinti keresés (kis-nagybetű nem számít)
      const found = countries.find(c => c.name.toLowerCase() === text.trim().toLowerCase());
      setResult(found || null);
    }
  };

  return (
    <View style={styles.container}>
    <Text style={styles.text}>Ismerd meg a világ országait</Text>
      <Text style={styles.header}>Ország keresése név vagy ID alapján:</Text>
      <TextInput
        style={styles.input}
        placeholder="Írd be az ország nevét vagy ID-jét"
        value={input}
        onChangeText={handleSearch}
      />

      {result ? (
        <View style={styles.result}>
          <Text style={styles.emoji}>{result.emoji}</Text>
          <Text style={styles.name}>{result.name}</Text>
          <Text style={styles.detail}>Főváros: {result.capital}</Text>
          <Text style={styles.detail}>Régió: {result.region}</Text>
          <Text style={styles.detail}>Valuta: {result.currency_name} ({result.currency_symbol})</Text>
        </View>
      ) : input.length > 0 ? (
        <Text style={styles.notFound}>Nincs találat!</Text>
      ) : null}
      <Link href="/" asChild>
         <Pressable style={styles.rowbutton}>
            <MaterialCommunityIcons name="arrow-left" size={25} color="black" />
            <Text style={styles.link}>Vissza a kezdőoldalra</Text>
          </Pressable>     
      </Link>
       <Link href="/house" asChild>
              <Pressable style={styles.rowbutton}>
                  <MaterialCommunityIcons name="arrow-right" size={25} color="black" />
                  <Text  style={styles.link}>Házkeresés</Text>
              </Pressable>
        </Link>
        <Link href="/kviz" asChild>
              <Pressable style={styles.rowbutton}>
                  <MaterialCommunityIcons name="arrow-right" size={25} color="black" />
                  <Text  style={styles.link}>Földrajzi Kvízjáték</Text>
              </Pressable>
        </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 25, 
    backgroundColor: '#d7eadc',
    borderWidth: 15,
    borderColor: '#15331d',
    borderRadius: 8,    
  },
  container2: { 
    marginHorizontal: 5,
  },
  header: { 
    fontSize: 18, 
    marginBottom: 14, 
    fontWeight: 'bold',
  },
  input: { 
    borderWidth: 3, 
    borderColor: '#1976d2', 
    borderRadius: 8, 
    padding: 10, 
    fontSize: 18, 
    marginBottom: 18, 
  },
  result: { 
    backgroundColor: '#e0f7fa', 
    borderRadius: 12,
    borderWidth: 5,
    borderColor: '#1976d2' ,
    padding: 16, 
    alignItems: 'center', 
  },
  emoji: { 
    fontSize: 48, 
    marginBottom: 10, 
  },
  name: { 
    fontSize: 28, 
    fontWeight: 'bold', 
  },
  detail: { 
    fontSize: 18, 
    marginVertical: 2, 
  },
  notFound: { 
    marginTop: 14, 
    color: '#c00', 
    fontWeight: 'bold', 
  },
  text: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 5,
    marginBottom: 10,
  },
  link: {
    color: '#fff',
    marginLeft: 5,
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
