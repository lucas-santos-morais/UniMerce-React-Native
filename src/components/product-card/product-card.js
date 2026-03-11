import { Text, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { styles } from "./style";

export function ProductCard({ item }) {
  
  function handlePress() {
    router.push(`/screens/details/${item.id}`);
    console.log("Clicou no produto ID:", item.id);
  }

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.8}>
      <Image
        source={{ uri: item.thumbnail }}
        style={styles.image}
      />
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={styles.price}>
        R$ {item.price.toFixed(2).replace('.', ',')}
      </Text>
    </TouchableOpacity>
  );
}