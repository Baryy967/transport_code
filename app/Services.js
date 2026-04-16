import { View, Text } from 'react-native';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function Services() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar />
      <Text style={{ textAlign: 'center', marginTop: 20 }}>
        Liste des services
      </Text>
      <Footer />
    </View>
  );
}