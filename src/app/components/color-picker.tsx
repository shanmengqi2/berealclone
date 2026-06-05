import { Text, View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import {
  BottomSheet,
  Button,
  ColorPicker,
  Host,
  VStack,
  RNHostView,
} from "@expo/ui/swift-ui";
import { useState } from "react";

export default function ColorPickerIOS() {
  const [isOpened, setIsOpened] = useState(false);
  const [color, setColor] = useState("#ff6347");
  return (
    <View style={styles.container}>
      <Text>Profile Page</Text>
      {/*<Host matchContents>
        <ColorPicker selection={color} onSelectionChange={setColor} />
      </Host>*/}
      <Text>No color picker in this platform</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 200,
    height: 200,
  },
});
