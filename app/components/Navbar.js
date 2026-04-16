import { StatusBar, View } from "react-native";

export default function Navbar(){

    return (
        <View
        style={{
            flex: 1,
            backgroundColor: "white",
            paddingTop: 40,
        }}
        >
            <StatusBar backgroundColor = "red" />
        </View>
    );
}