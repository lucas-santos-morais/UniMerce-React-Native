import { TouchableOpacity, Text } from "react-native";

export function NavButton({ icon, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={{ fontSize: 22 }}>{icon}</Text>
    </TouchableOpacity>
  );
}