import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#2567E8",
    fontWeight: "bold",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 8,
    backgroundColor: "#f0f0f0",
    alignSelf: "flex-start",
    borderRadius: 8,
  },
  backButtonText: {
    color: "#2567E8",
    fontWeight: "bold",
    fontSize: 16,
  },
  image: {
    width: width,
    height: 300,
    resizeMode: "contain",
    backgroundColor: "#f9f9f9",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 20,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  price: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2567E8",
    marginRight: 15,
  },
  discount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    backgroundColor: "#4CAF50", // Verde para destacar o desconto
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
  },
});