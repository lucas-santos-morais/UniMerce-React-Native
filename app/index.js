import { router } from "expo-router";
import { Text, View, KeyboardAvoidingView, Image, TextInput, TouchableOpacity, Alert, Platform } from "react-native";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../src/store/auth-slice";
import { styles } from "../src/styles/login/style";

export default function Login() {
    const [nome, setNome] = useState("");
    const [senha, setSenha] = useState("");
    
    const dispatch = useDispatch();

    function handleLogin() {    
        if (!nome.trim() || !senha.trim()) {
            Alert.alert("Erro", "Preencha todos os campos!");
            return;
        }

        const usuario = { nome, senha };
        
        dispatch(login(usuario)); 
        console.log("Usuário salvo no Redux:", usuario);

        router.replace("/screens/home");
    }
    return (

        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.header}>
                <Image
                    source={require("../src/assets/logo/UNIFECAF.png")}
                    style={styles.image}
                />
                <Text style={styles.title}>Bem vindo de volta!</Text>
                <Text style={styles.subtitle}>Insira seus dados para entrar na sua conta</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Nome</Text>
                <TextInput
                    style={styles.input}
                    value={nome}
                    onChangeText={setNome}
                />

                <Text style={styles.label}>Senha</Text>
                 <TextInput
                    style={styles.input}
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry={true} 
                />

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Entrar</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}