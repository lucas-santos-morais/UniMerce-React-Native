import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#2567E8"
    },
    header: {
        backgroundColor: "#fff",
        paddingTop: 150,
        paddingBottom: 150,
        paddingHorizontal:30,
        alignItems: "center",
    },
    image: {
        width: 300,
        height: 80,
        resizeMode: "contain",
    },
    title: {
        fontSize: 20,
        color: "#2567E8",
        fontWeight: "bold",
        marginTop: 50,
    },
    subtitle: {
        fontSize: 16,
        color: "#2567E8",
        fontWeight: "bold",
        marginTop: 15
    },
    card: {
        backgroundColor: "#fff",
        marginHorizontal: 30,
        padding: 24,
        marginTop: -95,
        borderRadius: 20,
        elevation: 10,
        shadowColor: "#000",
    },
    label: {
        marginBottom: 6,
        fontWeight: "800",
    },
    input: {
        borderWidth: 1,
        padding: 7,
        borderRadius: 8,
        borderColor: "#ccc",
        marginBottom: 16
    },
    button: {
        backgroundColor: "#2567E8",
        padding: 16,
        marginBottom: 16,
        borderRadius: 8, 
    },
    buttonText: {
        color: "#fff",
        fontSize: 20,
        fontWeight:"bold",
        textAlign: "center"
    }
})