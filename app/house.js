import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, Pressable } from 'react-native';
import {Link} from 'expo-router'
import { MaterialCommunityIcons, FontAwesome, Ionicons } from '@expo/vector-icons';
import houses from '../json_files/house-price-country.json';

const validCountries = ["Serbia", "Hungary", "Austria", "Germany", "Croatia"];

export default function HouseFilterScreen() {
  const [country, setCountry] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filtered, setFiltered] = useState([]);  //megfelelnek a feltetelnek

  const handleFilter = (countryValue, priceValue) => {

    const normalizedCountry = countryValue.trim().toLowerCase();
    const priceNum = parseInt(priceValue);

    // csak akkor szűr, ha ország es ár is van
    if (
      validCountries.some(
        (c) => c.toLowerCase() === normalizedCountry
      ) &&
      !isNaN(priceNum)
    ) {
      setFiltered(
        houses.filter(
          (h) =>
            h.country.toLowerCase() === normalizedCountry &&
            parseInt(h.price) <= priceNum
        )
      );
    } else {
      setFiltered([]);
    }
  };

  // beviteli mezők változására újra szűr
  const onCountryChange = (text) => {
    setCountry(text);
    handleFilter(text, maxPrice);
  };
  const onMaxPriceChange = (text) => {
    setMaxPrice(text);
    handleFilter(country, text);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Házkeresés egyszerűen és gyorsan</Text>
      <Text style={styles.header}>Melyik országban vennél házat?</Text>
      <TextInput
        style={styles.input}
        value={country}
        onChangeText={onCountryChange}
        placeholder="Pl. Hungary"
        autoCapitalize="none"
      />
      <Text style={styles.header}>Max összeg, amit költenél (RSD):</Text>
      <TextInput
        style={styles.input}
        value={maxPrice}
        onChangeText={onMaxPriceChange}
        keyboardType="numeric"
        placeholder="Pl. 5000000"
      />

      <ScrollView>
        {country.length > 0 && !validCountries.some(
          c => c.toLowerCase() === country.trim().toLowerCase()
        ) ? (
          <Text style={styles.noResult}>
            Csak ezeket írd be: Serbia, Hungary, Austria, Germany, Croatia
          </Text>
        ) : filtered.length === 0 && country && maxPrice ? (
          <Text style={styles.noResult}>Nincs találat erre a szűrésre.</Text>
        ) : (
          filtered.map((h, i) => (
            <View key={i} style={styles.houseItem}>
              <Text style={styles.price}>{Number(h.price).toLocaleString()} rsd</Text>
              <Text style={styles.desc}>
                Ország: {h.country} | Terület: {h.area} m², Szobák: {h.bedrooms}, Fürdő: {h.bathrooms}, Emeletek: {h.stories}
              </Text>
              <Text style={styles.details}>
                Pince: {h.basement === "yes" ? "igen" : "nem"}, Légkondi: {h.airconditioning === "yes" ? "igen" : "nem"}
              </Text>
              <Text style={styles.details}>
                Bútorozottság: {h.furnishingstatus}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
          <Link href="/" asChild>
            <Pressable style={styles.rowbutton}>
              <MaterialCommunityIcons name="arrow-left" size={25} color="black" />
              <Text  style={styles.link}>Vissza a kezdőoldalra</Text>
            </Pressable>
          </Link>
          <Link href="/orszagkereso" asChild>      
            <Pressable style={styles.rowbutton}>
               <MaterialCommunityIcons name="arrow-right" size={25} color="black" />
               <Text  style={styles.link}>Ismerd meg a világ országait</Text>       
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
    padding: 16,
    backgroundColor: "#e0f7fa",
    borderWidth: 15,
    borderColor: '#111960',
    borderRadius: 8,  
  },
  header: {
     fontSize: 20,
      fontWeight: 'bold',
       marginBottom: 8,
  },
  input: { 
      borderWidth: 3,
      borderColor: '#1976d2',
      borderRadius: 8,
      padding: 10,
      fontSize: 18,
      marginBottom: 14,
    },
  houseItem: { 
    backgroundColor: '#e3f2fd',
    borderWidth: 5,
    borderColor: '#1976d2', 
    borderRadius: 10, 
    marginBottom: 14, 
    padding: 12, 
  },
  price: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginBottom: 6,
  },
  desc: { 
    fontSize: 16, 
    color: "#333",
  },
  details: { 
    fontSize: 14, 
    color: "#444",
  },
  noResult: { 
    color: "#b00", 
    fontWeight: "bold", 
    marginTop: 12 ,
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
  text: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
