import { ScrollView, StyleSheet, Text, View } from "react-native";

import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";

export default function Home() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar />
      <SearchBar />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Voyago est votre guide de voyage tout-en-un !{"\n\n"}
          Découvrez les villes du Maroc, explorez leurs loisirs, monuments
          historiques, hôtels et services.{"\n\n"}
          Inscrivez-vous pour commenter, partager vos expériences et profiter de
          recommandations personnalisées.{"\n\n"}
          Avec Voyago, planifier votre séjour devient simple et agréable !
        </Text>

        <Gallery />
      </ScrollView>
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 15,
  },
  description: {
    fontSize: 16,
    color: "#333", // texte visible
    lineHeight: 24,
    textAlign: "justify",
    marginBottom: 20,
  },
});
