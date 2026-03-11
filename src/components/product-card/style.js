import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    width: "48%", 
    backgroundColor: "#fff",
    marginBottom: 16, 
    padding: 12,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  image: {
    width: "100%",
    height: 100,
    resizeMode: "contain",
    marginBottom: 8,
  },

  title: {
    fontWeight: "bold",
    marginBottom: 4,
  },

  price: {
    fontWeight: "bold",
    color: "#2567E8",
  },
});