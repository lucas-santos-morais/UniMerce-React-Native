import { TouchableOpacity, Text } from "react-native";
import { styles } from "./style";

export function CategoryButton({ title, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        active && styles.activeBorder,
      ]}
    >
      <Text
        style={[
          styles.text,
          active && styles.activeText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}