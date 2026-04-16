import { Text, View } from 'react-native';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function City() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar />
      <Text style={{ textAlign: 'center', marginTop: 20 }}>
        Liste des villes et activités
      </Text>
      <Footer />
    </View>
  );
}