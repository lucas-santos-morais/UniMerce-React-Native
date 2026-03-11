import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./style";
import { NavButton } from "../nav-button/index";
import { router } from "expo-router";

export function Footer() {
  const insets = useSafeAreaInsets();
  return (
    <View 
      style={[
        styles.container, 
        { paddingBottom: insets.bottom > 0 ? insets.bottom : 10 }
      ]}
    >
      <NavButton icon="🏠" onPress={() => router.replace("/screens/home")} />
      <NavButton icon="⚙️" onPress={() => router.replace("/screens/logout")} />
        
    </View>
  );
}