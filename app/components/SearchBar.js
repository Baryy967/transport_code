import { StyleSheet, TextInput, View } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

export default function SearchBar() {
  return (
    <View style={styles.container}>
      <Icon name="search" size={18} color="#555" style={styles.icon} />

      <TextInput
        placeholder="Rechercher une ville, un hôtel..."
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
  },

  icon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
  },
});
