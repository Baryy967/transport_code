import { router } from "expo-router";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

export default function Navbar() {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.navbar}>
        <Text style={styles.title}>Voyago</Text>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/components/Transport")}
        >
          <Icon name="car" size={18} color="white" />
          <Text style={styles.text}>Transport</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Icon name="hotel" size={18} color="white" />
          <Text style={styles.text}>Hotel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Icon name="bicycle" size={18} color="white" />
          <Text style={styles.text}>Activité</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Icon name="question" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <Icon name="search" size={18} color="#555" style={styles.icon} />
        <TextInput
          placeholder="Rechercher une ville   "
          placeholderTextColor="#888"
          style={styles.input}
        />
      </View>

      <View style={styles.content}>
        <ImageBackground
          source={require("./image3.jpg")}
          style={styles.imageBox}
          imageStyle={{ borderRadius: 15 }}
          resizeMode="cover"
        >
          <Text style={styles.description}>
            Explorez le Maroc{"\n"}
            avec Voyago
          </Text>
        </ImageBackground>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    height: 70,
    backgroundColor: "#2926b3",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },

  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  navItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    color: "white",
    fontSize: 14,
    marginLeft: 5,
  },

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

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  imageBox: {
    width: "90%",
    height: 220,
    justifyContent: "center",
    alignItems: "center",
  },

  description: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",

    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
});
