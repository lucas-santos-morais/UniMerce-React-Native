import { FlatList, View, ActivityIndicator, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { styles } from "../../src/styles/home/style";
import { ProductCard } from "../../src/components/product-card/product-card";
import { CategoryTabs } from "../../src/components/category-tabs/index";
import { Footer } from "../../src/components/footer/index";
import { buscarProdutosDaAba } from "../../src/services/api";

export default function Home() {
  const [categoria, setCategoria] = useState("masculino");
  const [produtos, setProdutos] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarProdutos() {
      setLoading(true);
      try {
        const dados = await buscarProdutosDaAba(categoria);
        setProdutos(dados);
      } catch (error) {
        alert("Erro ao carregar os produtos. Verifique sua conexão.");
      } finally {
        setLoading(false);
      }
    }

    carregarProdutos();
  }, [categoria]);

  return (
    <SafeAreaView style={styles.container}>
      <CategoryTabs
        categoria={categoria}
        setCategoria={setCategoria}
      />
      {loading ? (

        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color="#2567E8" />
          <Text style={{ marginTop: 10, color: "#2567E8", fontWeight: "bold" }}>
            Buscando produtos...
          </Text>
        </View>

      ) : (

        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 16 }}
          renderItem={({ item }) => (
            <ProductCard item={item} />
          )}
          contentContainerStyle={styles.listContent} 
          showsVerticalScrollIndicator={false}
        />
      )}

      <Footer />

    </SafeAreaView>
  );
}