import { View } from "react-native";
import { styles } from "./style";
import { CategoryButton } from "../category-button/index";

export function CategoryTabs({ categoria, setCategoria }) {
  return (
    <View style={styles.container}>
      <CategoryButton
        title="Masculino"
        active={categoria === "masculino"}
        onPress={() => setCategoria("masculino")}
      />

      <CategoryButton
        title="Feminino"
        active={categoria === "feminino"}
        onPress={() => setCategoria("feminino")}
      />
    </View>
  );
}