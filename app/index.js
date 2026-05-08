import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, Pressable} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import {Link} from 'expo-router';
import { MaterialCommunityIcons, FontAwesome, Ionicons } from '@expo/vector-icons';
import countries from '../json_files/countries.json';

export default function App() {

  const visitedIds = [14, 22, 15, 28, 31];
  const visitedCountries = countries.filter(c => visitedIds.includes(c.id));
  

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.textBody}>
            <Text style={styles.title}>Hén Benjamin</Text>
            <Text style={styles.subtitle}>Világjáró</Text>
            <Image
              source={{ uri: 'https://static.vecteezy.com/system/resources/thumbnails/024/183/502/small/male-avatar-portrait-of-a-young-man-with-a-beard-illustration-of-male-character-in-modern-color-style-vector.jpg' }}
              style={styles.avatar}
            />
            <Text style={styles.subtitle}>Országok, ahol jártam:</Text>
             {visitedCountries.map((country) => (
          <View key={country.id} style={styles.item}>
            <Text style={styles.emoji}>{country.emoji}</Text>
            <Text style={styles.name}>{country.name}</Text>
          </View>
          
        ))}
       <Link href="/orszagkereso" asChild>
        <Pressable style={styles.rowbutton}>
            <MaterialCommunityIcons name="arrow-right" size={25} color="black" />
            <Text  style={styles.link}>Ismerd meg a világ országait</Text>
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
        </ScrollView>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 8,
    backgroundColor: '#e0f7fa',
  },
  scrollView: {
    flex: 1,
  },
  textBody: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 24,
    backgroundColor: '#1976d2',
    borderRadius: 16,
    padding: 24,
  },
  title: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    color: 'white',
    fontSize: 22,
    fontStyle: 'italic',
    marginBottom: 24,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 8,
  },
  header: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 16, 
  },
  item: {
     flexDirection: 'row',
      alignItems: 'center', 
      padding: 8,
     },
  emoji: { 
    fontSize: 34, 
    marginRight: 16 ,
  },
  name: { 
    fontSize: 22, 
  },
  link: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 14,
  },
  rowbutton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 10, 
    marginBottom: 10, 
    backgroundColor: '#333', 
    borderRadius: 8,        
    paddingHorizontal: 12,
  },
});
