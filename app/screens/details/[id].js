import { View, Text, Image, ActivityIndicator, TouchableOpacity, ScrollView } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import { styles } from "../../../src/styles/details/style"; 

export default function Details() {
  const { id } = useLocalSearchParams();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarDetalhes() {
      try {
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduto(response.data);
      } catch (error) {
        alert("Erro ao carregar os detalhes do produto.");
      } finally {
        setLoading(false);
      }
    }

    carregarDetalhes();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#2567E8" />
        <Text style={styles.loadingText}>Carregando detalhes...</Text>
      </SafeAreaView>
    );
  }

  if (!produto) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{"< Voltar"}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: produto.thumbnail }} style={styles.image} />
        
        <View style={styles.content}>
          <Text style={styles.title}>{produto.title}</Text>
          <Text style={styles.description}>{produto.description}</Text>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>
              R$ {produto.price.toFixed(2).replace('.', ',')}
            </Text>
            
            <Text style={styles.discount}>
              {produto.discountPercentage}% OFF
            </Text>
          </View>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}