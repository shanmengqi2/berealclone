import {
  Text,
  View,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Edit src/app/index.tsx to edit this screen.
      </Text>
      <TextInput placeholder="Email" />
      <ActivityIndicator size={"large"} />
      <Link href={"/about"}>go to about</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#0a1045s",
  },
});
